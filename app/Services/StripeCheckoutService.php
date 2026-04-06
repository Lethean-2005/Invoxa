<?php

namespace App\Services;

use App\Models\Invoice;
use Stripe\Checkout\Session;
use Stripe\Stripe;

class StripeCheckoutService
{
    public function createSession(Invoice $invoice): Session
    {
        Stripe::setApiKey(config('services.stripe.secret'));

        $invoice->load(['user', 'client', 'items']);

        $lineItems = $invoice->items->map(function ($item) use ($invoice) {
            return [
                'price_data' => [
                    'currency' => strtolower($invoice->currency),
                    'product_data' => [
                        'name' => $item->description,
                    ],
                    'unit_amount' => (int) round($item->unit_price * 100),
                ],
                'quantity' => (int) $item->quantity,
            ];
        })->toArray();

        // Add tax as a line item if applicable
        if ($invoice->tax_amount > 0) {
            $lineItems[] = [
                'price_data' => [
                    'currency' => strtolower($invoice->currency),
                    'product_data' => [
                        'name' => "Tax ({$invoice->tax_rate}%)",
                    ],
                    'unit_amount' => (int) round($invoice->tax_amount * 100),
                ],
                'quantity' => 1,
            ];
        }

        // Add discount as a negative line item description
        if ($invoice->discount_amount > 0) {
            $lineItems[] = [
                'price_data' => [
                    'currency' => strtolower($invoice->currency),
                    'product_data' => [
                        'name' => 'Discount',
                    ],
                    'unit_amount' => (int) round($invoice->discount_amount * 100),
                ],
                'quantity' => 1,
            ];
        }

        $sessionParams = [
            'payment_method_types' => ['card'],
            'line_items' => $lineItems,
            'mode' => 'payment',
            'success_url' => route('public.invoice.payment-success', $invoice->public_token),
            'cancel_url' => route('public.invoice.show', $invoice->public_token),
            'customer_email' => $invoice->client->email,
            'metadata' => [
                'public_token' => $invoice->public_token,
                'invoice_id' => $invoice->id,
            ],
        ];

        // Use Stripe Connect destination charge if the user has a connected account
        if ($invoice->user->stripe_connect_id) {
            $sessionParams['payment_intent_data'] = [
                'transfer_data' => [
                    'destination' => $invoice->user->stripe_connect_id,
                ],
            ];
        }

        $session = Session::create($sessionParams);

        $invoice->update(['stripe_checkout_session_id' => $session->id]);

        return $session;
    }
}
