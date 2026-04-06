import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatusBadge from '@/Components/StatusBadge';
import CurrencyDisplay from '@/Components/CurrencyDisplay';
import Pagination from '@/Components/Pagination';
import SearchInput from '@/Components/SearchInput';
import EmptyState from '@/Components/EmptyState';
import { Head, Link, router } from '@inertiajs/react';
import { Invoice, InvoiceStatus, PaginatedData } from '@/types';
import { PlusIcon } from '@heroicons/react/24/outline';

interface Props {
    invoices: PaginatedData<Invoice>;
    filters: { status?: string; search?: string };
}

const statusTabs: { label: string; value: string }[] = [
    { label: 'All', value: '' },
    { label: 'Draft', value: 'draft' },
    { label: 'Sent', value: 'sent' },
    { label: 'Paid', value: 'paid' },
    { label: 'Overdue', value: 'overdue' },
];

export default function InvoicesIndex({ invoices, filters }: Props) {
    const handleSearch = (value: string) => {
        router.get(
            route('invoices.index'),
            { ...filters, search: value || undefined },
            { preserveState: true, replace: true },
        );
    };

    const handleStatusFilter = (status: string) => {
        router.get(
            route('invoices.index'),
            { ...filters, status: status || undefined },
            { preserveState: true, replace: true },
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">Invoices</h2>
                    <Link
                        href={route('invoices.create')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                    >
                        <PlusIcon className="h-4 w-4" />
                        New Invoice
                    </Link>
                </div>
            }
        >
            <Head title="Invoices" />

            {/* Filters */}
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-1 overflow-x-auto rounded-lg border border-gray-200 bg-white p-1">
                    {statusTabs.map((tab) => (
                        <button
                            key={tab.value}
                            onClick={() => handleStatusFilter(tab.value)}
                            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                                (filters.status || '') === tab.value
                                    ? 'bg-indigo-600 text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
                <div className="w-full max-w-sm">
                    <SearchInput
                        value={filters.search || ''}
                        onChange={handleSearch}
                        placeholder="Search invoices..."
                    />
                </div>
            </div>

            {invoices.data.length === 0 ? (
                <EmptyState
                    title="No invoices found"
                    description="Create your first invoice to get started."
                    actionLabel="New Invoice"
                    actionHref={route('invoices.create')}
                />
            ) : (
                <>
                    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Number
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Client
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Total
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Due Date
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {invoices.data.map((invoice) => (
                                    <tr
                                        key={invoice.id}
                                        className="cursor-pointer hover:bg-gray-50"
                                        onClick={() => router.visit(route('invoices.show', invoice.id))}
                                    >
                                        <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-indigo-600">
                                            {invoice.invoice_number}
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
                                            {invoice.client?.name || '-'}
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">
                                            <CurrencyDisplay amount={invoice.total} currency={invoice.currency} />
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-3">
                                            <StatusBadge status={invoice.status} />
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                                            {new Date(invoice.due_date).toLocaleDateString()}
                                        </td>
                                        <td
                                            className="whitespace-nowrap px-4 py-3 text-sm"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <Link
                                                href={route('invoices.show', invoice.id)}
                                                className="font-medium text-indigo-600 hover:text-indigo-500"
                                            >
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <Pagination links={invoices.links} meta={invoices.meta} />
                </>
            )}
        </AuthenticatedLayout>
    );
}
