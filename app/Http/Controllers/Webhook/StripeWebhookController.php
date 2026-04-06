<?php

namespace App\Http\Controllers\Webhook;

use App\Events\InvoicePaid;
use App\Models\Invoice;
use App\Models\Payment;
use Laravel\Cashier\Http\Controllers\WebhookController;
use Symfony\Component\HttpFoundation\Response;

class StripeWebhookController extends WebhookController
{
    public function handleCheckoutSessionCompleted(array $payload): Response
    {
        $session = $payload['data']['object'];

        $publicToken = $session['metadata']['public_token'] ?? null;

        if (! $publicToken) {
            return $this->successMethod();
        }

        $invoice = Invoice::where('public_token', $publicToken)->first();

        if (! $invoice || $invoice->status === 'paid') {
            return $this->successMethod();
        }

        $payment = Payment::create([
            'invoice_id' => $invoice->id,
            'user_id' => $invoice->user_id,
            'amount' => $invoice->total,
            'currency' => $invoice->currency,
            'stripe_payment_intent_id' => $session['payment_intent'] ?? null,
            'method' => 'stripe',
            'status' => 'succeeded',
            'paid_at' => now(),
            'metadata' => [
                'checkout_session_id' => $session['id'],
                'customer_email' => $session['customer_details']['email'] ?? null,
            ],
        ]);

        $invoice->update([
            'status' => 'paid',
            'paid_at' => now(),
            'stripe_payment_intent_id' => $session['payment_intent'] ?? null,
        ]);

        InvoicePaid::dispatch($invoice);

        return $this->successMethod();
    }
}
