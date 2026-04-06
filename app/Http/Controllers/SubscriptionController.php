<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SubscriptionController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $invoicesThisMonth = $user->invoices()
            ->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();

        return Inertia::render('Subscription/Index', [
            'subscription' => $user->subscription('default'),
            'onGracePeriod' => $user->subscription('default')?->onGracePeriod() ?? false,
            'subscribed' => $user->subscribed('default'),
            'invoicesThisMonth' => $invoicesThisMonth,
            'freeLimit' => 5,
        ]);
    }

    public function checkout(Request $request): RedirectResponse
    {
        $priceId = $request->input('price_id', config('cashier.plans.default'));

        return $request->user()
            ->newSubscription('default', $priceId)
            ->checkout([
                'success_url' => route('subscription.success'),
                'cancel_url' => route('subscription.index'),
            ])
            ->redirect();
    }

    public function success(): RedirectResponse
    {
        return redirect()->route('subscription.index')
            ->with('success', 'Subscription activated successfully!');
    }

    public function portal(Request $request): RedirectResponse
    {
        return $request->user()->redirectToBillingPortal(route('subscription.index'));
    }
}
