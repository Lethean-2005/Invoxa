<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        $stats = [
            'totalRevenue' => Payment::where('user_id', $user->id)
                ->where('status', 'succeeded')
                ->sum('amount'),
            'pendingInvoices' => $user->invoices()->whereIn('status', ['sent', 'viewed'])->count(),
            'paidInvoices' => $user->invoices()->where('status', 'paid')->count(),
            'overdueInvoices' => $user->invoices()->overdueUnpaid()->count(),
            'clientCount' => $user->clients()->count(),
        ];

        $monthlyRevenue = Payment::where('user_id', $user->id)
            ->where('status', 'succeeded')
            ->where('paid_at', '>=', now()->subMonths(12)->startOfMonth())
            ->select(
                DB::raw("DATE_FORMAT(paid_at, '%Y-%m') as month"),
                DB::raw('SUM(amount) as revenue')
            )
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        $recentActivity = ActivityLog::where('user_id', $user->id)
            ->latest()
            ->limit(10)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'monthlyRevenue' => $monthlyRevenue,
            'recentActivity' => $recentActivity,
        ]);
    }
}
