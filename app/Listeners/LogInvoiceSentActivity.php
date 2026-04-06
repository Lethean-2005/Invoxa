<?php

namespace App\Listeners;

use App\Events\InvoiceSent;
use App\Models\ActivityLog;

class LogInvoiceSentActivity
{
    public function handle(InvoiceSent $event): void
    {
        $invoice = $event->invoice;

        ActivityLog::create([
            'user_id' => $invoice->user_id,
            'subject_type' => $invoice::class,
            'subject_id' => $invoice->id,
            'action' => 'invoice_sent',
            'description' => "Invoice {$invoice->invoice_number} sent to {$invoice->client->email}",
        ]);
    }
}
