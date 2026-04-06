<?php

namespace App\Mail;

use App\Models\Invoice;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class InvoiceReminder extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public Invoice $invoice,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "Reminder: Invoice {$this->invoice->invoice_number} is overdue",
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.invoice-reminder',
            with: [
                'invoice' => $this->invoice,
                'daysOverdue' => $this->invoice->due_date->diffInDays(now()),
                'url' => route('public.invoice.show', $this->invoice->public_token),
            ],
        );
    }
}
