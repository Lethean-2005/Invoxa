<?php

namespace App\Http\Controllers;

use App\Events\InvoiceSent as InvoiceSentEvent;
use App\Http\Requests\StoreInvoiceRequest;
use App\Http\Requests\UpdateInvoiceRequest;
use App\Models\Invoice;
use App\Services\InvoiceCalculator;
use App\Services\InvoiceNumberGenerator;
use App\Services\PdfGenerator;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class InvoiceController extends Controller
{
    public function __construct(
        protected InvoiceNumberGenerator $numberGenerator,
        protected InvoiceCalculator $calculator,
        protected PdfGenerator $pdfGenerator,
    ) {}

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Invoice::class);

        $invoices = $request->user()
            ->invoices()
            ->with('client:id,name,email,company')
            ->when($request->input('status'), fn ($q, $status) => $q->byStatus($status))
            ->when($request->input('search'), function ($q, $search) {
                $q->where(function ($query) use ($search) {
                    $query->where('invoice_number', 'like', "%{$search}%")
                        ->orWhereHas('client', fn ($cq) => $cq->where('name', 'like', "%{$search}%"));
                });
            })
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Invoices/Index', [
            'invoices' => $invoices,
            'filters' => $request->only('search', 'status'),
        ]);
    }

    public function create(Request $request): Response
    {
        $this->authorize('create', Invoice::class);

        return Inertia::render('Invoices/Create', [
            'clients' => $request->user()->clients()->select('id', 'name', 'email', 'company')->get(),
            'defaults' => [
                'tax_rate' => $request->user()->default_tax_rate,
                'currency' => $request->user()->default_currency,
            ],
        ]);
    }

    public function store(StoreInvoiceRequest $request): RedirectResponse
    {
        $this->authorize('create', Invoice::class);

        $validated = $request->validated();
        $user = $request->user();

        $totals = $this->calculator->calculate(
            $validated['items'],
            $validated['tax_rate'] ?? $user->default_tax_rate,
            $validated['discount_amount'] ?? 0,
        );

        $invoice = DB::transaction(function () use ($user, $validated, $totals) {
            $invoiceNumber = $this->numberGenerator->generate($user);

            $invoice = $user->invoices()->create([
                'client_id' => $validated['client_id'],
                'invoice_number' => $invoiceNumber,
                'status' => 'draft',
                'issue_date' => $validated['issue_date'] ?? now()->toDateString(),
                'due_date' => $validated['due_date'],
                'subtotal' => $totals['subtotal'],
                'tax_rate' => $validated['tax_rate'] ?? $user->default_tax_rate,
                'tax_amount' => $totals['tax_amount'],
                'discount_amount' => $validated['discount_amount'] ?? 0,
                'total' => $totals['total'],
                'currency' => $user->default_currency,
                'notes' => $validated['notes'] ?? null,
                'terms' => $validated['terms'] ?? null,
            ]);

            foreach ($validated['items'] as $index => $item) {
                $invoice->items()->create([
                    'description' => $item['description'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'amount' => round($item['quantity'] * $item['unit_price'], 2),
                    'sort_order' => $index,
                ]);
            }

            return $invoice;
        });

        return redirect()->route('invoices.show', $invoice)
            ->with('success', 'Invoice created successfully.');
    }

    public function show(Invoice $invoice): Response
    {
        $this->authorize('view', $invoice);

        $invoice->load(['client', 'items', 'payment']);

        return Inertia::render('Invoices/Show', [
            'invoice' => $invoice,
        ]);
    }

    public function edit(Invoice $invoice, Request $request): Response
    {
        $this->authorize('update', $invoice);

        $invoice->load(['client', 'items']);

        return Inertia::render('Invoices/Edit', [
            'invoice' => $invoice,
            'clients' => $request->user()->clients()->select('id', 'name', 'email', 'company')->get(),
        ]);
    }

    public function update(UpdateInvoiceRequest $request, Invoice $invoice): RedirectResponse
    {
        $this->authorize('update', $invoice);

        $validated = $request->validated();

        $totals = $this->calculator->calculate(
            $validated['items'],
            $validated['tax_rate'] ?? $invoice->tax_rate,
            $validated['discount_amount'] ?? 0,
        );

        DB::transaction(function () use ($invoice, $validated, $totals, $request) {
            $invoice->update([
                'client_id' => $validated['client_id'],
                'issue_date' => $validated['issue_date'] ?? $invoice->issue_date,
                'due_date' => $validated['due_date'],
                'subtotal' => $totals['subtotal'],
                'tax_rate' => $validated['tax_rate'] ?? $request->user()->default_tax_rate,
                'tax_amount' => $totals['tax_amount'],
                'discount_amount' => $validated['discount_amount'] ?? 0,
                'total' => $totals['total'],
                'notes' => $validated['notes'] ?? null,
                'terms' => $validated['terms'] ?? null,
            ]);

            $invoice->items()->delete();

            foreach ($validated['items'] as $index => $item) {
                $invoice->items()->create([
                    'description' => $item['description'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'amount' => round($item['quantity'] * $item['unit_price'], 2),
                    'sort_order' => $index,
                ]);
            }
        });

        return redirect()->route('invoices.show', $invoice)
            ->with('success', 'Invoice updated successfully.');
    }

    public function destroy(Invoice $invoice): RedirectResponse
    {
        $this->authorize('delete', $invoice);

        $invoice->delete();

        return redirect()->route('invoices.index')
            ->with('success', 'Invoice deleted successfully.');
    }

    public function send(Invoice $invoice): RedirectResponse
    {
        $this->authorize('send', $invoice);

        $invoice->update([
            'status' => 'sent',
            'sent_at' => now(),
        ]);

        InvoiceSentEvent::dispatch($invoice);

        return redirect()->route('invoices.show', $invoice)
            ->with('success', 'Invoice sent successfully.');
    }

    public function duplicate(Invoice $invoice): RedirectResponse
    {
        $this->authorize('view', $invoice);

        $user = request()->user();

        $newInvoice = DB::transaction(function () use ($invoice, $user) {
            $invoiceNumber = $this->numberGenerator->generate($user);

            $newInvoice = $invoice->replicate([
                'invoice_number',
                'status',
                'public_token',
                'sent_at',
                'paid_at',
                'reminded_at',
                'reminder_count',
                'stripe_checkout_session_id',
                'stripe_payment_intent_id',
                'pdf_path',
            ]);

            $newInvoice->invoice_number = $invoiceNumber;
            $newInvoice->status = 'draft';
            $newInvoice->issue_date = now()->toDateString();
            $newInvoice->save();

            foreach ($invoice->items as $item) {
                $newItem = $item->replicate();
                $newInvoice->items()->save($newItem);
            }

            return $newInvoice;
        });

        return redirect()->route('invoices.show', $newInvoice)
            ->with('success', 'Invoice duplicated successfully.');
    }

    public function downloadPdf(Invoice $invoice): BinaryFileResponse
    {
        $this->authorize('view', $invoice);

        $path = $invoice->pdf_path;

        if (! $path || ! \Storage::disk('local')->exists($path)) {
            $path = $this->pdfGenerator->generate($invoice);
        }

        return response()->download(\Storage::disk('local')->path($path), "invoice-{$invoice->invoice_number}.pdf");
    }
}
