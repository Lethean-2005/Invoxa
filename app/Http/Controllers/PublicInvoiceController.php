<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use App\Services\PdfGenerator;
use App\Services\StripeCheckoutService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class PublicInvoiceController extends Controller
{
    public function show(string $token): Response
    {
        $invoice = $this->findInvoiceByToken($token);

        if ($invoice->status === 'sent') {
            $invoice->update(['status' => 'viewed']);
        }

        $invoice->load(['user', 'client', 'items']);

        return Inertia::render('Public/Invoice', [
            'invoice' => $invoice,
        ]);
    }

    public function pay(string $token, StripeCheckoutService $checkoutService): RedirectResponse
    {
        $invoice = $this->findInvoiceByToken($token);

        if (in_array($invoice->status, ['paid', 'cancelled'])) {
            return redirect()->route('public.invoice.show', $token)
                ->with('error', 'This invoice has already been paid or cancelled.');
        }

        $session = $checkoutService->createSession($invoice);

        return redirect()->away($session->url);
    }

    public function paymentSuccess(string $token): Response
    {
        $invoice = $this->findInvoiceByToken($token);
        $invoice->load(['user', 'client']);

        return Inertia::render('Public/PaymentSuccess', [
            'invoice' => $invoice,
        ]);
    }

    public function downloadPdf(string $token, PdfGenerator $pdfGenerator): BinaryFileResponse
    {
        $invoice = $this->findInvoiceByToken($token);

        $path = $invoice->pdf_path;

        if (! $path || ! \Storage::disk('local')->exists($path)) {
            $path = $pdfGenerator->generate($invoice);
        }

        return response()->download(
            \Storage::disk('local')->path($path),
            "invoice-{$invoice->invoice_number}.pdf"
        );
    }

    protected function findInvoiceByToken(string $token): Invoice
    {
        $invoice = Invoice::where('public_token', $token)->first();

        if (! $invoice) {
            throw new NotFoundHttpException('Invoice not found.');
        }

        return $invoice;
    }
}
