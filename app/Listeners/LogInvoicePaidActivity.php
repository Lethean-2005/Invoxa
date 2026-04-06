<?php

namespace App\Listeners;

use App\Events\InvoicePaid;
use App\Models\ActivityLog;

class LogInvoicePaidActivity
{
    public function handle(InvoicePaid $event): void
    {
        $invoice = $event->invoice;

        ActivityLog::create([
            'user_id' => $invoice->user_id,
            'subject_type' => $invoice::class,
            'subject_id' => $invoice->id,
            'action' => 'invoice_paid',
            'description' => "Invoice {$invoice->invoice_number} paid - {$invoice->currency} {$invoice->total}",
        ]);
    }
}
