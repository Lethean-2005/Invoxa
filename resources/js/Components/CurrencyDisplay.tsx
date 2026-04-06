interface CurrencyDisplayProps {
    amount: number;
    currency?: string;
}

export default function CurrencyDisplay({ amount, currency = 'USD' }: CurrencyDisplayProps) {
    const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);

    return <span>{formatted}</span>;
}
