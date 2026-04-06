<?php

namespace App\Services;

class InvoiceCalculator
{
    public function calculate(array $items, float $taxRate, float $discountAmount = 0): array
    {
        $subtotal = 0;

        foreach ($items as $item) {
            $subtotal += round((float) $item['quantity'] * (float) $item['unit_price'], 2);
        }

        $taxableAmount = $subtotal - $discountAmount;
        $taxAmount = $taxableAmount > 0 ? round($taxableAmount * ($taxRate / 100), 2) : 0;
        $total = round($subtotal - $discountAmount + $taxAmount, 2);

        return [
            'subtotal' => $subtotal,
            'tax_amount' => $taxAmount,
            'total' => max(0, $total),
        ];
    }
}
