<?php

namespace App\Listeners;

use App\Events\InvoiceOverdue;
use App\Models\ActivityLog;

class LogOverdueActivity
{
    public function handle(InvoiceOverdue $event): void
    {
        $invoice = $event->invoice;

        ActivityLog::create([
            'user_id' => $invoice->user_id,
            'subject_type' => $invoice::class,
            'subject_id' => $invoice->id,
            'action' => 'invoice_overdue',
            'description' => "Invoice {$invoice->invoice_number} is overdue (due {$invoice->due_date->format('Y-m-d')})",
        ]);
    }
}
