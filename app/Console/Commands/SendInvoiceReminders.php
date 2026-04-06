<?php

namespace App\Console\Commands;

use App\Mail\InvoiceReminder;
use App\Models\Invoice;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class SendInvoiceReminders extends Command
{
    protected $signature = 'invoices:send-reminders';

    protected $description = 'Send reminder emails for overdue invoices';

    public function handle(): int
    {
        $invoices = Invoice::with(['client', 'user'])
            ->whereIn('status', ['sent', 'viewed', 'overdue'])
            ->where('due_date', '<', now()->toDateString())
            ->where('reminder_count', '<', 3)
            ->where(function ($query) {
                $query->whereNull('reminded_at')
                    ->orWhere('reminded_at', '<=', now()->subDays(3));
            })
            ->get();

        $count = 0;

        foreach ($invoices as $invoice) {
            Mail::to($invoice->client->email)
                ->send(new InvoiceReminder($invoice));

            $invoice->update([
                'reminder_count' => $invoice->reminder_count + 1,
                'reminded_at' => now(),
                'status' => 'overdue',
            ]);

            $count++;
            $this->info("Reminder sent for invoice {$invoice->invoice_number}");
        }

        $this->info("Total reminders sent: {$count}");

        return self::SUCCESS;
    }
}
