import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import { Head, Link, useForm } from '@inertiajs/react';
import { Client } from '@/types';

interface Props {
    client: Client;
}

export default function ClientEdit({ client }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: client.name,
        email: client.email,
        phone: client.phone || '',
        company: client.company || '',
        address_line_1: client.address_line_1 || '',
        address_line_2: client.address_line_2 || '',
        city: client.city || '',
        state: client.state || '',
        postal_code: client.postal_code || '',
        country: client.country || '',
        notes: client.notes || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('clients.update', client.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Client</h2>
            }
        >
            <Head title="Edit Client" />

            <div className="mx-auto max-w-2xl">
                <form onSubmit={submit} className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="name" value="Name *" />
                            <TextInput
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="mt-1 block w-full"
                                required
                            />
                            <InputError message={errors.name} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="email" value="Email *" />
                            <TextInput
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="mt-1 block w-full"
                                required
                            />
                            <InputError message={errors.email} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="phone" value="Phone" />
                            <TextInput
                                id="phone"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.phone} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="company" value="Company" />
                            <TextInput
                                id="company"
                                value={data.company}
                                onChange={(e) => setData('company', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.company} className="mt-1" />
                        </div>
                    </div>

                    <div>
                        <InputLabel htmlFor="address_line_1" value="Address Line 1" />
                        <TextInput
                            id="address_line_1"
                            value={data.address_line_1}
                            onChange={(e) => setData('address_line_1', e.target.value)}
                            className="mt-1 block w-full"
                        />
                        <InputError message={errors.address_line_1} className="mt-1" />
                    </div>
                    <div>
                        <InputLabel htmlFor="address_line_2" value="Address Line 2" />
                        <TextInput
                            id="address_line_2"
                            value={data.address_line_2}
                            onChange={(e) => setData('address_line_2', e.target.value)}
                            className="mt-1 block w-full"
                        />
                        <InputError message={errors.address_line_2} className="mt-1" />
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                        <div>
                            <InputLabel htmlFor="city" value="City" />
                            <TextInput
                                id="city"
                                value={data.city}
                                onChange={(e) => setData('city', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.city} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="state" value="State" />
                            <TextInput
                                id="state"
                                value={data.state}
                                onChange={(e) => setData('state', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.state} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="postal_code" value="Postal Code" />
                            <TextInput
                                id="postal_code"
                                value={data.postal_code}
                                onChange={(e) => setData('postal_code', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.postal_code} className="mt-1" />
                        </div>
                    </div>

                    <div>
                        <InputLabel htmlFor="country" value="Country" />
                        <TextInput
                            id="country"
                            value={data.country}
                            onChange={(e) => setData('country', e.target.value)}
                            className="mt-1 block w-full"
                        />
                        <InputError message={errors.country} className="mt-1" />
                    </div>

                    <div>
                        <InputLabel htmlFor="notes" value="Notes" />
                        <textarea
                            id="notes"
                            value={data.notes}
                            onChange={(e) => setData('notes', e.target.value)}
                            rows={3}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                        <InputError message={errors.notes} className="mt-1" />
                    </div>

                    <div className="flex justify-end gap-3">
                        <Link href={route('clients.show', client.id)}>
                            <SecondaryButton type="button">Cancel</SecondaryButton>
                        </Link>
                        <PrimaryButton disabled={processing}>Update Client</PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
