<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $monthlyRevenue = Payment::where('user_id', $user->id)
            ->where('status', 'succeeded')
            ->where('paid_at', '>=', now()->subMonths(12)->startOfMonth())
            ->select(
                DB::raw("DATE_FORMAT(paid_at, '%Y-%m') as month"),
                DB::raw('SUM(amount) as revenue'),
                DB::raw('COUNT(*) as count')
            )
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        $invoiceStatusBreakdown = $user->invoices()
            ->select('status', DB::raw('COUNT(*) as count'), DB::raw('SUM(total) as total_amount'))
            ->groupBy('status')
            ->get();

        $topClients = $user->clients()
            ->select('clients.id', 'clients.name', 'clients.email', 'clients.company')
            ->join('invoices', 'clients.id', '=', 'invoices.client_id')
            ->join('payments', 'invoices.id', '=', 'payments.invoice_id')
            ->where('payments.status', 'succeeded')
            ->groupBy('clients.id', 'clients.name', 'clients.email', 'clients.company')
            ->selectRaw('SUM(payments.amount) as total_revenue')
            ->orderByDesc('total_revenue')
            ->limit(10)
            ->get();

        return Inertia::render('Reports/Index', [
            'monthlyRevenue' => $monthlyRevenue,
            'invoiceStatusBreakdown' => $invoiceStatusBreakdown,
            'topClients' => $topClients,
        ]);
    }
}
