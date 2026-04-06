import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatusBadge from '@/Components/StatusBadge';
import CurrencyDisplay from '@/Components/CurrencyDisplay';
import ConfirmModal from '@/Components/ConfirmModal';
import { Head, Link, router } from '@inertiajs/react';
import { Invoice } from '@/types';
import {
    PaperAirplaneIcon,
    ArrowDownTrayIcon,
    DocumentDuplicateIcon,
    PencilIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import { useState } from 'react';

interface Props {
    invoice: Invoice;
}

export default function InvoiceShow({ invoice }: Props) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const isDraft = invoice.status === 'draft';

    const handleSend = () => {
        router.post(route('invoices.send', invoice.id));
    };

    const handleDuplicate = () => {
        router.post(route('invoices.duplicate', invoice.id));
    };

    const handleDelete = () => {
        router.delete(route('invoices.destroy', invoice.id));
    };

    const timelineSteps = [
        { label: 'Created', date: invoice.created_at, done: true },
        { label: 'Sent', date: invoice.sent_at, done: !!invoice.sent_at },
        { label: 'Paid', date: invoice.paid_at, done: !!invoice.paid_at },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <h2 className="text-xl font-semibold leading-tight text-gray-800">
                            {invoice.invoice_number}
                        </h2>
                        <StatusBadge status={invoice.status} />
                    </div>
                    <div className="flex gap-2">
                        {(isDraft || invoice.status === 'sent') && (
                            <button
                                onClick={handleSend}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                            >
                                <PaperAirplaneIcon className="h-4 w-4" />
                                Send
                            </button>
                        )}
                        <a
                            href={route('invoices.pdf', invoice.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            <ArrowDownTrayIcon className="h-4 w-4" />
                            PDF
                        </a>
                        <button
                            onClick={handleDuplicate}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            <DocumentDuplicateIcon className="h-4 w-4" />
                            Duplicate
                        </button>
                        {isDraft && (
                            <>
                                <Link
                                    href={route('invoices.edit', invoice.id)}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    <PencilIcon className="h-4 w-4" />
                                    Edit
                                </Link>
                                <button
                                    onClick={() => setShowDeleteModal(true)}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                                >
                                    <TrashIcon className="h-4 w-4" />
                                    Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>
            }
        >
            <Head title={invoice.invoice_number} />

            {/* Status Timeline */}
            <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                    {timelineSteps.map((step, i) => (
                        <div key={step.label} className="flex flex-1 items-center">
                            <div className="flex flex-col items-center">
                                <div
                                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                                        step.done
                                            ? 'bg-indigo-600 text-white'
                                            : 'border-2 border-gray-300 text-gray-400'
                                    }`}
                                >
                                    {i + 1}
                                </div>
                                <span className="mt-1 text-xs font-medium text-gray-600">{step.label}</span>
                                {step.date && (
                                    <span className="text-xs text-gray-400">
                                        {new Date(step.date).toLocaleDateString()}
                                    </span>
                                )}
                            </div>
                            {i < timelineSteps.length - 1 && (
                                <div
                                    className={`mx-2 h-0.5 flex-1 ${
                                        step.done ? 'bg-indigo-600' : 'bg-gray-200'
                                    }`}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Invoice Preview */}
            <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                {/* Header */}
                <div className="flex justify-between">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">INVOICE</h3>
                        <p className="mt-1 text-sm text-gray-500">{invoice.invoice_number}</p>
                    </div>
                    <div className="text-right text-sm text-gray-600">
                        <p>
                            <span className="font-medium">Issue Date:</span>{' '}
                            {new Date(invoice.issue_date).toLocaleDateString()}
                        </p>
                        <p>
                            <span className="font-medium">Due Date:</span>{' '}
                            {new Date(invoice.due_date).toLocaleDateString()}
                        </p>
                    </div>
                </div>

                {/* Client Info */}
                {invoice.client && (
                    <div className="mt-8">
                        <p className="text-xs font-semibold uppercase text-gray-500">Bill To</p>
                        <p className="mt-1 text-sm font-medium text-gray-900">{invoice.client.name}</p>
                        <p className="text-sm text-gray-600">{invoice.client.email}</p>
                        {invoice.client.company && (
                            <p className="text-sm text-gray-600">{invoice.client.company}</p>
                        )}
                        {invoice.client.address_line_1 && (
                            <p className="text-sm text-gray-600">
                                {invoice.client.address_line_1}
                                {invoice.client.address_line_2 && `, ${invoice.client.address_line_2}`}
                            </p>
                        )}
                        {(invoice.client.city || invoice.client.state || invoice.client.postal_code) && (
                            <p className="text-sm text-gray-600">
                                {[invoice.client.city, invoice.client.state, invoice.client.postal_code]
                                    .filter(Boolean)
                                    .join(', ')}
                            </p>
                        )}
                    </div>
                )}

                {/* Items Table */}
                <div className="mt-8">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b-2 border-gray-200">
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
                                    <td className="py-3 text-right text-sm text-gray-600">{item.quantity}</td>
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
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Tax ({invoice.tax_rate}%)</span>
                            <span className="text-gray-900">
                                <CurrencyDisplay amount={invoice.tax_amount} currency={invoice.currency} />
                            </span>
                        </div>
                        <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-semibold">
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

                {/* Payment Info */}
                {invoice.payment && (
                    <div className="mt-8 rounded-lg bg-green-50 p-4">
                        <p className="text-sm font-medium text-green-800">
                            Payment received on{' '}
                            {new Date(invoice.payment.paid_at).toLocaleDateString()} via{' '}
                            {invoice.payment.method}
                        </p>
                    </div>
                )}
            </div>

            <ConfirmModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
                title="Delete Invoice"
                message={`Are you sure you want to delete invoice ${invoice.invoice_number}? This action cannot be undone.`}
                confirmLabel="Delete"
                confirmColor="danger"
            />
        </AuthenticatedLayout>
    );
}
