<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Stripe\Account;
use Stripe\AccountLink;
use Stripe\Stripe;

class StripeConnectController extends Controller
{
    public function redirect(Request $request): RedirectResponse
    {
        Stripe::setApiKey(config('services.stripe.secret'));

        $user = $request->user();

        if (! $user->stripe_connect_id) {
            $account = Account::create([
                'type' => 'express',
                'email' => $user->email,
                'capabilities' => [
                    'card_payments' => ['requested' => true],
                    'transfers' => ['requested' => true],
                ],
            ]);

            $user->update(['stripe_connect_id' => $account->id]);
        }

        $accountLink = AccountLink::create([
            'account' => $user->stripe_connect_id,
            'refresh_url' => route('stripe-connect.redirect'),
            'return_url' => route('stripe-connect.callback'),
            'type' => 'account_onboarding',
        ]);

        return redirect()->away($accountLink->url);
    }

    public function callback(Request $request): RedirectResponse
    {
        Stripe::setApiKey(config('services.stripe.secret'));

        $user = $request->user();

        if ($user->stripe_connect_id) {
            $account = Account::retrieve($user->stripe_connect_id);

            if ($account->charges_enabled) {
                $user->update(['stripe_connect_onboarded' => true]);

                return redirect()->route('settings.edit')
                    ->with('success', 'Stripe Connect setup completed successfully.');
            }
        }

        return redirect()->route('settings.edit')
            ->with('error', 'Stripe Connect setup is not yet complete. Please try again.');
    }

    public function dashboard(Request $request): RedirectResponse
    {
        Stripe::setApiKey(config('services.stripe.secret'));

        $user = $request->user();

        $loginLink = Account::createLoginLink($user->stripe_connect_id);

        return redirect()->away($loginLink->url);
    }
}
