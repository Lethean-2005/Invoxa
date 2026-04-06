<x-mail::message>
# Payment Confirmed

Hello {{ $invoice->client->name }},

We have received your payment for invoice **{{ $invoice->invoice_number }}**.

**Payment Details:**
- **Invoice Number:** {{ $invoice->invoice_number }}
- **Amount Paid:** {{ $payment->currency }} {{ number_format($payment->amount, 2) }}
- **Payment Date:** {{ $payment->paid_at->format('M d, Y') }}
- **Payment Method:** {{ ucfirst($payment->method) }}

<x-mail::button :url="$url">
View Receipt
</x-mail::button>

Thank you for your prompt payment.

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
