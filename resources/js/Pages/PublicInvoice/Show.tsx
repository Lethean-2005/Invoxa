import PublicLayout from '@/Layouts/PublicLayout';
import CurrencyDisplay from '@/Components/CurrencyDisplay';
import { Head, router } from '@inertiajs/react';
import { Invoice } from '@/types';

interface Props {
    invoice: Invoice;
    isPaid: boolean;
}

export default function PublicInvoiceShow({ invoice, isPaid }: Props) {
    const handlePay = () => {
        router.post(route('invoice.public.pay', invoice.public_token));
    };

    return (
        <PublicLayout>
            <Head title={`Invoice ${invoice.invoice_number}`} />

            <div className="relative">
                {/* Paid Stamp */}
                {isPaid && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <div className="rotate-[-15deg] rounded-xl border-4 border-green-500 px-8 py-3 text-4xl font-extrabold uppercase tracking-widest text-green-500 opacity-30">
                            Paid
                        </div>
                    </div>
                )}

                {/* Business Header */}
                <div className="flex items-start justify-between">
                    <div>
                        {invoice.client && (
                            <div>
                                {(invoice as any).user?.business_logo && (
                                    <img
                                        src={`/storage/${(invoice as any).user.business_logo}`}
                                        alt="Business logo"
                                        className="mb-4 h-16 w-auto"
                                    />
                                )}
                                {(invoice as any).user?.business_name && (
                                    <p className="text-lg font-bold text-gray-900">
                                        {(invoice as any).user.business_name}
                                    </p>
                                )}
                                {(invoice as any).user?.business_address && (
                                    <p className="whitespace-pre-line text-sm text-gray-600">
                                        {(invoice as any).user.business_address}
                                    </p>
                                )}
                                {(invoice as any).user?.business_phone && (
                                    <p className="text-sm text-gray-600">
                                        {(invoice as any).user.business_phone}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                    <div className="text-right">
                        <h1 className="text-3xl font-bold text-gray-900">INVOICE</h1>
                        <p className="mt-1 text-sm font-medium text-gray-600">
                            {invoice.invoice_number}
                        </p>
                    </div>
                </div>

                {/* Invoice Meta */}
                <div className="mt-8 grid grid-cols-2 gap-8">
                    <div>
                        <p className="text-xs font-semibold uppercase text-gray-500">Bill To</p>
                        {invoice.client && (
                            <div className="mt-1">
                                <p className="text-sm font-medium text-gray-900">{invoice.client.name}</p>
                                <p className="text-sm text-gray-600">{invoice.client.email}</p>
                                {invoice.client.company && (
                                    <p className="text-sm text-gray-600">{invoice.client.company}</p>
                                )}
                                {invoice.client.address_line_1 && (
                                    <p className="text-sm text-gray-600">{invoice.client.address_line_1}</p>
                                )}
                                {(invoice.client.city || invoice.client.state || invoice.client.postal_code) && (
                                    <p className="text-sm text-gray-600">
                                        {[invoice.client.city, invoice.client.state, invoice.client.postal_code]
                                            .filter(Boolean)
                                            .join(', ')}
                                    </p>
                                )}
                                {invoice.client.country && (
                                    <p className="text-sm text-gray-600">{invoice.client.country}</p>
                                )}
                            </div>
                        )}
                    </div>
                    <div className="text-right">
                        <div className="space-y-1 text-sm">
                            <p>
                                <span className="font-medium text-gray-600">Issue Date: </span>
                                <span className="text-gray-900">
                                    {new Date(invoice.issue_date).toLocaleDateString()}
                                </span>
                            </p>
                            <p>
                                <span className="font-medium text-gray-600">Due Date: </span>
                                <span className="text-gray-900">
                                    {new Date(invoice.due_date).toLocaleDateString()}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Line Items */}
                <div className="mt-8">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b-2 border-gray-300">
                                <th className="pb-2 text-left text-xs font-semibold uppercase text-gray-500">
                                    Description
                                </th>
                                <th className="pb-2 text-right text-xs font-semibold uppercase text-gray-500">
                                    Qty
                                </th>
                                <th className="pb-2 text-right text-xs font-semibold uppercase text-gray-500">
                                    Price
                                </th>
                                <th className="pb-2 text-right text-xs font-semibold uppercase text-gray-500">
                                    Amount
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {invoice.items?.map((item) => (
                                <tr key={item.id}>
                                    <td className="py-3 text-sm text-gray-900">{item.description}</td>
                                    <td className="py-3 text-right text-sm text-gray-600">
                                        {item.quantity}
                                    </td>
                                    <td className="py-3 text-right text-sm text-gray-600">
                                        <CurrencyDisplay amount={item.unit_price} currency={invoice.currency} />
                                    </td>
                                    <td className="py-3 text-right text-sm font-medium text-gray-900">
                                        <CurrencyDisplay amount={item.amount} currency={invoice.currency} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Totals */}
                <div className="mt-6 flex justify-end">
                    <div className="w-64 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="text-gray-900">
                                <CurrencyDisplay amount={invoice.subtotal} currency={invoice.currency} />
                            </span>
                        </div>
                        {invoice.discount_amount > 0 && (
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Discount</span>
                                <span className="text-red-600">
                                    -<CurrencyDisplay amount={invoice.discount_amount} currency={invoice.currency} />
                                </span>
                            </div>
                        )}
                        {invoice.tax_amount > 0 && (
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Tax ({invoice.tax_rate}%)</span>
                                <span className="text-gray-900">
                                    <CurrencyDisplay amount={invoice.tax_amount} currency={invoice.currency} />
                                </span>
                            </div>
                        )}
                        <div className="flex justify-between border-t-2 border-gray-300 pt-2 text-lg font-bold">
                            <span className="text-gray-900">Total</span>
                            <span className="text-gray-900">
                                <CurrencyDisplay amount={invoice.total} currency={invoice.currency} />
                            </span>
                        </div>
                    </div>
                </div>

                {/* Notes & Terms */}
                {invoice.notes && (
                    <div className="mt-8 border-t border-gray-100 pt-4">
                        <p className="text-xs font-semibold uppercase text-gray-500">Notes</p>
                        <p className="mt-1 text-sm text-gray-600">{invoice.notes}</p>
                    </div>
                )}
                {invoice.terms && (
                    <div className="mt-4">
                        <p className="text-xs font-semibold uppercase text-gray-500">Terms</p>
                        <p className="mt-1 text-sm text-gray-600">{invoice.terms}</p>
                    </div>
                )}

                {/* Actions */}
                <div className="mt-8 flex justify-center gap-4 border-t border-gray-200 pt-6">
                    {!isPaid && (
                        <button
                            onClick={handlePay}
                            className="rounded-lg bg-indigo-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-indigo-500"
                        >
                            Pay Now
                        </button>
                    )}
                    <a
                        href={route('invoice.public.pdf', invoice.public_token)}
                        className="rounded-lg border border-gray-300 bg-white px-8 py-3 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                    >
                        Download PDF
                    </a>
                </div>
            </div>
        </PublicLayout>
    );
}
