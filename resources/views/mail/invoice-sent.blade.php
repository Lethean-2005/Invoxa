<x-mail::message>
# Hello {{ $invoice->client->name }},

You have received a new invoice from **{{ $invoice->user->business_name }}**.

**Invoice Details:**
- **Invoice Number:** {{ $invoice->invoice_number }}
- **Amount Due:** {{ $invoice->currency }} {{ number_format($invoice->total, 2) }}
- **Issue Date:** {{ $invoice->issue_date->format('M d, Y') }}
- **Due Date:** {{ $invoice->due_date->format('M d, Y') }}

<x-mail::button :url="$url">
View & Pay Invoice
</x-mail::button>

If you have any questions about this invoice, please contact {{ $invoice->user->business_name }} directly.

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
