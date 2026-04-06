<?php

namespace App\Mail;

use App\Models\Invoice;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class InvoiceSent extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public Invoice $invoice,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "Invoice {$this->invoice->invoice_number} from {$this->invoice->user->business_name}",
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.invoice-sent',
            with: [
                'invoice' => $this->invoice,
                'url' => route('public.invoice.show', $this->invoice->public_token),
            ],
        );
    }
}
