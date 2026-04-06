<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>Invoice {{ $invoice->invoice_number }}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-size: 12px;
            color: #333;
            line-height: 1.5;
        }
        .container {
            padding: 40px;
        }
        .header {
            display: table;
            width: 100%;
            margin-bottom: 40px;
        }
        .header-left {
            display: table-cell;
            width: 50%;
            vertical-align: top;
        }
        .header-right {
            display: table-cell;
            width: 50%;
            vertical-align: top;
            text-align: right;
        }
        .business-name {
            font-size: 22px;
            font-weight: bold;
            color: #1a1a1a;
            margin-bottom: 5px;
        }
        .business-address {
            color: #666;
            font-size: 11px;
            white-space: pre-line;
        }
        .invoice-title {
            font-size: 28px;
            font-weight: bold;
            color: #2563eb;
            margin-bottom: 10px;
        }
        .invoice-meta {
            font-size: 11px;
            color: #666;
        }
        .invoice-meta strong {
            color: #333;
        }
        .logo {
            max-width: 150px;
            max-height: 60px;
            margin-bottom: 10px;
        }
        .bill-to {
            margin-bottom: 30px;
            padding: 15px;
            background-color: #f8f9fa;
            border-radius: 4px;
        }
        .bill-to-label {
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #999;
            margin-bottom: 5px;
        }
        .client-name {
            font-size: 14px;
            font-weight: bold;
            color: #1a1a1a;
        }
        .client-details {
            color: #666;
            font-size: 11px;
        }
        table.items {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }
        table.items thead th {
            background-color: #2563eb;
            color: #fff;
            padding: 10px 12px;
            text-align: left;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        table.items thead th:last-child,
        table.items thead th:nth-child(2),
        table.items thead th:nth-child(3) {
            text-align: right;
        }
        table.items tbody td {
            padding: 10px 12px;
            border-bottom: 1px solid #eee;
            font-size: 11px;
        }
        table.items tbody td:last-child,
        table.items tbody td:nth-child(2),
        table.items tbody td:nth-child(3) {
            text-align: right;
        }
        table.items tbody tr:nth-child(even) {
            background-color: #fafafa;
        }
        .totals {
            width: 100%;
            display: table;
        }
        .totals-spacer {
            display: table-cell;
            width: 60%;
        }
        .totals-table {
            display: table-cell;
            width: 40%;
        }
        .totals-table table {
            width: 100%;
            border-collapse: collapse;
        }
        .totals-table table td {
            padding: 6px 12px;
            font-size: 11px;
        }
        .totals-table table td:last-child {
            text-align: right;
        }
        .totals-table .total-row {
            border-top: 2px solid #2563eb;
            font-size: 14px;
            font-weight: bold;
            color: #2563eb;
        }
        .notes-section {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #eee;
        }
        .notes-label {
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #999;
            margin-bottom: 5px;
        }
        .notes-text {
            color: #666;
            font-size: 11px;
            white-space: pre-line;
        }
        .status-badge {
            display: inline-block;
            padding: 3px 10px;
            border-radius: 12px;
            font-size: 10px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .status-paid {
            background-color: #dcfce7;
            color: #166534;
        }
        .status-draft {
            background-color: #f3f4f6;
            color: #374151;
        }
        .status-sent, .status-viewed {
            background-color: #dbeafe;
            color: #1e40af;
        }
        .status-overdue {
            background-color: #fee2e2;
            color: #991b1b;
        }
    </style>
</head>
<body>
<div class="container">
    <div class="header">
        <div class="header-left">
            @if($invoice->user->business_logo)
                <img src="{{ storage_path('app/public/' . $invoice->user->business_logo) }}" class="logo" alt="Logo">
            @endif
            <div class="business-name">{{ $invoice->user->business_name ?? $invoice->user->name }}</div>
            @if($invoice->user->business_address)
                <div class="business-address">{{ $invoice->user->business_address }}</div>
            @endif
            @if($invoice->user->business_phone)
                <div class="business-address">{{ $invoice->user->business_phone }}</div>
            @endif
        </div>
        <div class="header-right">
            <div class="invoice-title">INVOICE</div>
            <div class="invoice-meta">
                <strong>Invoice #:</strong> {{ $invoice->invoice_number }}<br>
                <strong>Issue Date:</strong> {{ $invoice->issue_date->format('M d, Y') }}<br>
                <strong>Due Date:</strong> {{ $invoice->due_date->format('M d, Y') }}<br>
                <span class="status-badge status-{{ $invoice->status }}">{{ ucfirst($invoice->status) }}</span>
            </div>
        </div>
    </div>

    <div class="bill-to">
        <div class="bill-to-label">Bill To</div>
        <div class="client-name">{{ $invoice->client->name }}</div>
        <div class="client-details">
            @if($invoice->client->company){{ $invoice->client->company }}<br>@endif
            {{ $invoice->client->email }}<br>
            @if($invoice->client->address_line_1){{ $invoice->client->address_line_1 }}<br>@endif
            @if($invoice->client->address_line_2){{ $invoice->client->address_line_2 }}<br>@endif
            @if($invoice->client->city || $invoice->client->state || $invoice->client->postal_code)
                {{ collect([$invoice->client->city, $invoice->client->state, $invoice->client->postal_code])->filter()->implode(', ') }}<br>
            @endif
            @if($invoice->client->country){{ $invoice->client->country }}@endif
        </div>
    </div>

    <table class="items">
        <thead>
            <tr>
                <th style="width: 50%">Description</th>
                <th style="width: 15%">Quantity</th>
                <th style="width: 15%">Unit Price</th>
                <th style="width: 20%">Amount</th>
            </tr>
        </thead>
        <tbody>
            @foreach($invoice->items as $item)
                <tr>
                    <td>{{ $item->description }}</td>
                    <td>{{ number_format($item->quantity, 2) }}</td>
                    <td>{{ $invoice->currency }} {{ number_format($item->unit_price, 2) }}</td>
                    <td>{{ $invoice->currency }} {{ number_format($item->amount, 2) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <div class="totals">
        <div class="totals-spacer"></div>
        <div class="totals-table">
            <table>
                <tr>
                    <td>Subtotal</td>
                    <td>{{ $invoice->currency }} {{ number_format($invoice->subtotal, 2) }}</td>
                </tr>
                @if($invoice->discount_amount > 0)
                    <tr>
                        <td>Discount</td>
                        <td>-{{ $invoice->currency }} {{ number_format($invoice->discount_amount, 2) }}</td>
                    </tr>
                @endif
                @if($invoice->tax_rate > 0)
                    <tr>
                        <td>Tax ({{ number_format($invoice->tax_rate, 2) }}%)</td>
                        <td>{{ $invoice->currency }} {{ number_format($invoice->tax_amount, 2) }}</td>
                    </tr>
                @endif
                <tr class="total-row">
                    <td>Total</td>
                    <td>{{ $invoice->currency }} {{ number_format($invoice->total, 2) }}</td>
                </tr>
            </table>
        </div>
    </div>

    @if($invoice->notes || $invoice->terms)
        <div class="notes-section">
            @if($invoice->notes)
                <div style="margin-bottom: 15px;">
                    <div class="notes-label">Notes</div>
                    <div class="notes-text">{{ $invoice->notes }}</div>
                </div>
            @endif
            @if($invoice->terms)
                <div>
                    <div class="notes-label">Terms & Conditions</div>
                    <div class="notes-text">{{ $invoice->terms }}</div>
                </div>
            @endif
        </div>
    @endif
</div>
</body>
</html>
