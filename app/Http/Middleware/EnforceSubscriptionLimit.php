<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnforceSubscriptionLimit
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        $invoicesThisMonth = $user->invoices()
            ->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();

        if ($invoicesThisMonth >= 5 && ! $user->subscribed('default')) {
            return redirect()->back()->with('error', 'You have reached the free plan limit of 5 invoices per month. Please subscribe to create more invoices.');
        }

        return $next($request);
    }
}
