import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, useForm, router } from '@inertiajs/react';
import { User } from '@/types';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';
import { FormEvent } from 'react';

interface Props {
    user: User;
}

export default function SettingsEdit({ user }: Props) {
    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        business_name: user.business_name || '',
        business_address: user.business_address || '',
        business_phone: user.business_phone || '',
        business_logo: null as File | null,
        invoice_prefix: user.invoice_prefix || 'INV-',
        default_tax_rate: user.default_tax_rate ?? 0,
        default_currency: user.default_currency || 'USD',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route('settings.update'), {
            forceFormData: true,
        });
    };

    const handleStripeConnect = () => {
        router.post(route('settings.stripe.connect'));
    };

    const handleStripeDisconnect = () => {
        router.post(route('settings.stripe.disconnect'));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">Settings</h2>
            }
        >
            <Head title="Settings" />

            <div className="mx-auto max-w-2xl space-y-6">
                {/* Business Information */}
                <form onSubmit={submit} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="text-base font-semibold text-gray-900">Business Information</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        This information appears on your invoices.
                    </p>

                    <div className="mt-6 space-y-4">
                        <div>
                            <InputLabel htmlFor="business_name" value="Business Name" />
                            <TextInput
                                id="business_name"
                                value={data.business_name}
                                onChange={(e) => setData('business_name', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.business_name} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="business_address" value="Business Address" />
                            <textarea
                                id="business_address"
                                value={data.business_address}
                                onChange={(e) => setData('business_address', e.target.value)}
                                rows={3}
                                className="mt-1 block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <InputError message={errors.business_address} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="business_phone" value="Business Phone" />
                            <TextInput
                                id="business_phone"
                                value={data.business_phone}
                                onChange={(e) => setData('business_phone', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.business_phone} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="business_logo" value="Logo" />
                            <input
                                id="business_logo"
                                type="file"
                                accept="image/*"
                                onChange={(e) => setData('business_logo', e.target.files?.[0] || null)}
                                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-indigo-700 hover:file:bg-indigo-100"
                            />
                            {user.business_logo && (
                                <div className="mt-2">
                                    <img
                                        src={`/storage/${user.business_logo}`}
                                        alt="Business logo"
                                        className="h-16 w-auto rounded"
                                    />
                                </div>
                            )}
                            <InputError message={errors.business_logo} className="mt-1" />
                        </div>
                    </div>

                    <hr className="my-6 border-gray-200" />

                    <h3 className="text-base font-semibold text-gray-900">Invoice Defaults</h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <InputLabel htmlFor="invoice_prefix" value="Invoice Prefix" />
                            <TextInput
                                id="invoice_prefix"
                                value={data.invoice_prefix}
                                onChange={(e) => setData('invoice_prefix', e.target.value)}
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.invoice_prefix} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="default_tax_rate" value="Default Tax Rate (%)" />
                            <TextInput
                                id="default_tax_rate"
                                type="number"
                                value={String(data.default_tax_rate)}
                                onChange={(e) =>
                                    setData('default_tax_rate', parseFloat(e.target.value) || 0)
                                }
                                min="0"
                                step="0.01"
                                className="mt-1 block w-full"
                            />
                            <InputError message={errors.default_tax_rate} className="mt-1" />
                        </div>
                        <div>
                            <InputLabel htmlFor="default_currency" value="Currency" />
                            <select
                                id="default_currency"
                                value={data.default_currency}
                                onChange={(e) => setData('default_currency', e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="USD">USD - US Dollar</option>
                                <option value="EUR">EUR - Euro</option>
                                <option value="GBP">GBP - British Pound</option>
                                <option value="CAD">CAD - Canadian Dollar</option>
                                <option value="AUD">AUD - Australian Dollar</option>
                            </select>
                            <InputError message={errors.default_currency} className="mt-1" />
                        </div>
                    </div>

                    <div className="mt-6 flex items-center gap-4">
                        <PrimaryButton disabled={processing}>Save Settings</PrimaryButton>
                        {recentlySuccessful && (
                            <p className="text-sm text-green-600">Saved.</p>
                        )}
                    </div>
                </form>

                {/* Stripe Connect */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="text-base font-semibold text-gray-900">Stripe Connect</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Connect your Stripe account to accept online payments.
                    </p>

                    <div className="mt-4 flex items-center gap-3">
                        {user.stripe_connect_onboarded ? (
                            <>
                                <div className="flex items-center gap-2 text-sm text-green-600">
                                    <CheckCircleIcon className="h-5 w-5" />
                                    <span className="font-medium">Connected</span>
                                </div>
                                <button
                                    onClick={handleStripeDisconnect}
                                    className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
                                >
                                    Disconnect
                                </button>
                            </>
                        ) : (
                            <>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <XCircleIcon className="h-5 w-5" />
                                    <span>Not connected</span>
                                </div>
                                <button
                                    onClick={handleStripeConnect}
                                    className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
                                >
                                    Connect with Stripe
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
