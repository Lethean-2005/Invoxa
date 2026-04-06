import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import LineItemRow from '@/Components/LineItemRow';
import CurrencyDisplay from '@/Components/CurrencyDisplay';
import useInvoiceCalculator from '@/hooks/useInvoiceCalculator';
import { Head, Link, useForm } from '@inertiajs/react';
import { Client } from '@/types';
import { PlusIcon } from '@heroicons/react/24/outline';
import { FormEvent, useState } from 'react';

interface Props {
    clients: Client[];
    defaultTaxRate: number;
}

interface ItemForm {
    description: string;
    quantity: number;
    unit_price: number;
}

export default function InvoiceCreate({ clients, defaultTaxRate }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        client_id: '',
        issue_date: new Date().toISOString().split('T')[0],
        due_date: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
        items: [{ description: '', quantity: 1, unit_price: 0 }] as ItemForm[],
        tax_rate: defaultTaxRate || 0,
        discount_amount: 0,
        notes: '',
        terms: '',
        send: false,
    });

    const [clientSearch, setClientSearch] = useState('');

    const { subtotal, taxAmount, total } = useInvoiceCalculator(
        data.items,
        data.tax_rate,
        data.discount_amount,
    );

    const filteredClients = clients.filter(
        (c) =>
            !clientSearch ||
            c.name.toLowerCase().includes(clientSearch.toLowerCase()) ||
            c.email.toLowerCase().includes(clientSearch.toLowerCase()),
    );

    const handleItemChange = (index: number, field: string, value: string | number) => {
        const newItems = [...data.items];
        newItems[index] = { ...newItems[index], [field]: value };
        setData('items', newItems);
    };

    const addItem = () => {
        setData('items', [...data.items, { description: '', quantity: 1, unit_price: 0 }]);
    };

    const removeItem = (index: number) => {
        if (data.items.length <= 1) return;
        setData(
            'items',
            data.items.filter((_, i) => i !== index),
        );
    };

    const submit = (e: FormEvent, send: boolean = false) => {
        e.preventDefault();
        setData('send', send);
        post(route('invoices.store'), { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">New Invoice</h2>
            }
        >
            <Head title="New Invoice" />

            <form onSubmit={(e) => submit(e, false)} className="mx-auto max-w-4xl">
                <div className="space-y-6">
                    {/* Client & Dates */}
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                            <div>
                                <InputLabel htmlFor="client_id" value="Client *" />
                                <div className="relative mt-1">
                                    <input
                                        type="text"
                                        value={clientSearch}
                                        onChange={(e) => setClientSearch(e.target.value)}
                                        placeholder="Search clients..."
                                        className="block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    />
                                    {clientSearch && !data.client_id && (
                                        <div className="absolute z-10 mt-1 max-h-48 w-full overflow-auto rounded-md border border-gray-200 bg-white shadow-lg">
                                            {filteredClients.map((client) => (
                                                <button
                                                    key={client.id}
                                                    type="button"
                                                    onClick={() => {
                                                        setData('client_id', String(client.id));
                                                        setClientSearch(client.name);
                                                    }}
                                                    className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                                                >
                                                    <div className="font-medium">{client.name}</div>
                                                    <div className="text-xs text-gray-500">{client.email}</div>
                                                </button>
                                            ))}
                                            {filteredClients.length === 0 && (
                                                <div className="px-4 py-2 text-sm text-gray-500">No clients found</div>
                                            )}
                                        </div>
                                    )}
                                    {data.client_id && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setData('client_id', '');
                                                setClientSearch('');
                                            }}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                                <InputError message={errors.client_id} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel htmlFor="issue_date" value="Issue Date *" />
                                <TextInput
                                    id="issue_date"
                                    type="date"
                                    value={data.issue_date}
                                    onChange={(e) => setData('issue_date', e.target.value)}
                                    className="mt-1 block w-full"
                                    required
                                />
                                <InputError message={errors.issue_date} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel htmlFor="due_date" value="Due Date *" />
                                <TextInput
                                    id="due_date"
                                    type="date"
                                    value={data.due_date}
                                    onChange={(e) => setData('due_date', e.target.value)}
                                    className="mt-1 block w-full"
                                    required
                                />
                                <InputError message={errors.due_date} className="mt-1" />
                            </div>
                        </div>
                    </div>

                    {/* Line Items */}
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-sm font-semibold text-gray-900">Line Items</h3>
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="pb-2 text-left text-xs font-semibold uppercase text-gray-500">
                                        Description
                                    </th>
                                    <th className="w-24 pb-2 text-right text-xs font-semibold uppercase text-gray-500">
                                        Qty
                                    </th>
                                    <th className="w-32 pb-2 text-right text-xs font-semibold uppercase text-gray-500">
                                        Price
                                    </th>
                                    <th className="w-28 pb-2 text-right text-xs font-semibold uppercase text-gray-500">
                                        Amount
                                    </th>
                                    <th className="w-12 pb-2" />
                                </tr>
                            </thead>
                            <tbody>
                                {data.items.map((item, index) => (
                                    <LineItemRow
                                        key={index}
                                        index={index}
                                        item={item}
                                        onChange={handleItemChange}
                                        onRemove={removeItem}
                                        errors={errors as unknown as Record<string, string>}
                                    />
                                ))}
                            </tbody>
                        </table>
                        <button
                            type="button"
                            onClick={addItem}
                            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-500"
                        >
                            <PlusIcon className="h-4 w-4" />
                            Add Line Item
                        </button>
                    </div>

                    {/* Totals & Notes */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div>
                                <InputLabel htmlFor="notes" value="Notes" />
                                <textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    rows={3}
                                    className="mt-1 block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Notes visible to client..."
                                />
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor="terms" value="Terms" />
                                <textarea
                                    id="terms"
                                    value={data.terms}
                                    onChange={(e) => setData('terms', e.target.value)}
                                    rows={3}
                                    className="mt-1 block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Payment terms..."
                                />
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Subtotal</span>
                                    <span className="text-sm font-medium text-gray-900">
                                        <CurrencyDisplay amount={subtotal} />
                                    </span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <InputLabel htmlFor="discount_amount" value="Discount ($)" className="w-32 shrink-0" />
                                    <TextInput
                                        id="discount_amount"
                                        type="number"
                                        value={String(data.discount_amount)}
                                        onChange={(e) =>
                                            setData('discount_amount', parseFloat(e.target.value) || 0)
                                        }
                                        min="0"
                                        step="0.01"
                                        className="w-full text-right text-sm"
                                    />
                                </div>
                                <div className="flex items-center gap-4">
                                    <InputLabel htmlFor="tax_rate" value="Tax Rate (%)" className="w-32 shrink-0" />
                                    <TextInput
                                        id="tax_rate"
                                        type="number"
                                        value={String(data.tax_rate)}
                                        onChange={(e) =>
                                            setData('tax_rate', parseFloat(e.target.value) || 0)
                                        }
                                        min="0"
                                        step="0.01"
                                        className="w-full text-right text-sm"
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Tax</span>
                                    <span className="text-sm text-gray-700">
                                        <CurrencyDisplay amount={taxAmount} />
                                    </span>
                                </div>
                                <div className="border-t border-gray-200 pt-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-base font-semibold text-gray-900">Total</span>
                                        <span className="text-lg font-bold text-gray-900">
                                            <CurrencyDisplay amount={total} />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3">
                        <Link href={route('invoices.index')}>
                            <SecondaryButton type="button">Cancel</SecondaryButton>
                        </Link>
                        <SecondaryButton type="submit" disabled={processing}>
                            Save as Draft
                        </SecondaryButton>
                        <PrimaryButton
                            type="button"
                            disabled={processing}
                            onClick={(e) => submit(e as unknown as FormEvent, true)}
                        >
                            Save & Send
                        </PrimaryButton>
                    </div>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
