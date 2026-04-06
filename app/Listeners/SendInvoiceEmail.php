<?php

namespace App\Listeners;

use App\Events\InvoiceSent;
use App\Mail\InvoiceSent as InvoiceSentMailable;
use Illuminate\Support\Facades\Mail;

class SendInvoiceEmail
{
    public function handle(InvoiceSent $event): void
    {
        $invoice = $event->invoice->load(['client', 'user']);

        Mail::to($invoice->client->email)
            ->send(new InvoiceSentMailable($invoice));
    }
}
