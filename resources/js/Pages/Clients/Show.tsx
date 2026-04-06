import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatusBadge from '@/Components/StatusBadge';
import CurrencyDisplay from '@/Components/CurrencyDisplay';
import Pagination from '@/Components/Pagination';
import EmptyState from '@/Components/EmptyState';
import { Head, Link, router } from '@inertiajs/react';
import { Client, Invoice, PaginatedData } from '@/types';
import { PencilIcon } from '@heroicons/react/24/outline';

interface Props {
    client: Client;
    invoices: PaginatedData<Invoice>;
}

export default function ClientShow({ client, invoices }: Props) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">{client.name}</h2>
                    <Link
                        href={route('clients.edit', client.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                    >
                        <PencilIcon className="h-4 w-4" />
                        Edit
                    </Link>
                </div>
            }
        >
            <Head title={client.name} />

            {/* Client Info */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <p className="text-xs font-medium uppercase text-gray-500">Email</p>
                        <p className="mt-1 text-sm text-gray-900">{client.email}</p>
                    </div>
                    {client.phone && (
                        <div>
                            <p className="text-xs font-medium uppercase text-gray-500">Phone</p>
                            <p className="mt-1 text-sm text-gray-900">{client.phone}</p>
                        </div>
                    )}
                    {client.company && (
                        <div>
                            <p className="text-xs font-medium uppercase text-gray-500">Company</p>
                            <p className="mt-1 text-sm text-gray-900">{client.company}</p>
                        </div>
                    )}
                    {(client.address_line_1 || client.city) && (
                        <div>
                            <p className="text-xs font-medium uppercase text-gray-500">Address</p>
                            <p className="mt-1 text-sm text-gray-900">
                                {[
                                    client.address_line_1,
                                    client.address_line_2,
                                    [client.city, client.state, client.postal_code]
                                        .filter(Boolean)
                                        .join(', '),
                                    client.country,
                                ]
                                    .filter(Boolean)
                                    .join('\n')
                                    .split('\n')
                                    .map((line, i) => (
                                        <span key={i}>
                                            {line}
                                            <br />
                                        </span>
                                    ))}
                            </p>
                        </div>
                    )}
                    {client.notes && (
                        <div className="sm:col-span-2">
                            <p className="text-xs font-medium uppercase text-gray-500">Notes</p>
                            <p className="mt-1 text-sm text-gray-900">{client.notes}</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Client Invoices */}
            <div className="mt-6">
                <h3 className="mb-4 text-base font-semibold text-gray-900">Invoices</h3>
                {invoices.data.length === 0 ? (
                    <EmptyState
                        title="No invoices"
                        description="This client has no invoices yet."
                        actionLabel="Create Invoice"
                        actionHref={route('invoices.create')}
                    />
                ) : (
                    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                        Number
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
                                            <CurrencyDisplay amount={invoice.total} currency={invoice.currency} />
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-3">
                                            <StatusBadge status={invoice.status} />
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                                            {new Date(invoice.due_date).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <Pagination links={invoices.links} meta={invoices.meta} />
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
