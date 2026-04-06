<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureStripeConnectOnboarded
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->user()->stripe_connect_onboarded) {
            return redirect()->back()->with('error', 'You must complete Stripe Connect onboarding before performing this action.');
        }

        return $next($request);
    }
}
