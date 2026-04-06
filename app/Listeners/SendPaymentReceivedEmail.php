<?php

namespace App\Listeners;

use App\Events\InvoicePaid;
use App\Mail\PaymentReceived;
use Illuminate\Support\Facades\Mail;

class SendPaymentReceivedEmail
{
    public function handle(InvoicePaid $event): void
    {
        $invoice = $event->invoice->load(['client', 'user', 'payment']);

        $mailable = new PaymentReceived($invoice, $invoice->payment);

        Mail::to($invoice->client->email)
            ->cc($invoice->user->email)
            ->send($mailable);
    }
}
