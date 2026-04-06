<x-mail::message>
# Payment Reminder

Hello {{ $invoice->client->name }},

This is a friendly reminder that invoice **{{ $invoice->invoice_number }}** from **{{ $invoice->user->business_name }}** is now **{{ $daysOverdue }} {{ Str::plural('day', $daysOverdue) }} overdue**.

**Invoice Details:**
- **Invoice Number:** {{ $invoice->invoice_number }}
- **Amount Due:** {{ $invoice->currency }} {{ number_format($invoice->total, 2) }}
- **Due Date:** {{ $invoice->due_date->format('M d, Y') }}

Please settle this invoice at your earliest convenience.

<x-mail::button :url="$url" color="error">
Pay Now
</x-mail::button>

If you have already made this payment, please disregard this reminder.

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
