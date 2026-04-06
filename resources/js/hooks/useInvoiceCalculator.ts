import { useMemo } from 'react';

interface LineItem {
    quantity: number;
    unit_price: number;
}

interface InvoiceCalculation {
    subtotal: number;
    taxAmount: number;
    total: number;
}

export default function useInvoiceCalculator(
    items: LineItem[],
    taxRate: number,
    discountAmount: number,
): InvoiceCalculation {
    return useMemo(() => {
        const subtotal = items.reduce(
            (sum, item) => sum + (item.quantity || 0) * (item.unit_price || 0),
            0,
        );
        const afterDiscount = Math.max(0, subtotal - (discountAmount || 0));
        const taxAmount = afterDiscount * ((taxRate || 0) / 100);
        const total = afterDiscount + taxAmount;

        return {
            subtotal: Math.round(subtotal * 100) / 100,
            taxAmount: Math.round(taxAmount * 100) / 100,
            total: Math.round(total * 100) / 100,
        };
    }, [items, taxRate, discountAmount]);
}
