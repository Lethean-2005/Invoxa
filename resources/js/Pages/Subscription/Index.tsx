import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { Plan } from '@/types';
import { CheckIcon } from '@heroicons/react/24/outline';

interface Props {
    plans: Plan[];
    currentPlan: string | null;
    usage: {
        invoicesThisMonth: number;
        limit: number;
    };
}

export default function SubscriptionIndex({ plans, currentPlan, usage }: Props) {
    const usagePercent = usage.limit > 0 ? Math.min(100, (usage.invoicesThisMonth / usage.limit) * 100) : 0;

    const handleUpgrade = (planId: string) => {
        router.post(route('subscription.checkout'), { plan: planId });
    };

    const handleManage = () => {
        router.visit(route('subscription.portal'));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">Subscription</h2>
            }
        >
            <Head title="Subscription" />

            <div className="mx-auto max-w-3xl space-y-6">
                {/* Usage */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="text-base font-semibold text-gray-900">Current Usage</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        {usage.invoicesThisMonth} of {usage.limit === 0 ? 'unlimited' : usage.limit} invoices
                        this month
                    </p>
                    {usage.limit > 0 && (
                        <div className="mt-3">
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
                                <div
                                    className={`h-full rounded-full transition-all ${
                                        usagePercent >= 90
                                            ? 'bg-red-500'
                                            : usagePercent >= 70
                                              ? 'bg-yellow-500'
                                              : 'bg-indigo-600'
                                    }`}
                                    style={{ width: `${usagePercent}%` }}
                                />
                            </div>
                            <p className="mt-1 text-right text-xs text-gray-500">
                                {Math.round(usagePercent)}% used
                            </p>
                        </div>
                    )}
                </div>

                {/* Plans */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {plans.map((plan) => {
                        const isCurrentPlan = currentPlan === plan.id;
                        return (
                            <div
                                key={plan.id}
                                className={`relative rounded-xl border-2 bg-white p-6 shadow-sm ${
                                    isCurrentPlan ? 'border-indigo-600' : 'border-gray-200'
                                }`}
                            >
                                {isCurrentPlan && (
                                    <div className="absolute -top-3 left-4 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-semibold text-white">
                                        Current Plan
                                    </div>
                                )}
                                <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                                <div className="mt-2">
                                    <span className="text-3xl font-bold text-gray-900">
                                        ${plan.price}
                                    </span>
                                    {plan.price > 0 && (
                                        <span className="text-sm text-gray-500">/month</span>
                                    )}
                                </div>
                                <ul className="mt-6 space-y-3">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2">
                                            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                                            <span className="text-sm text-gray-600">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-6">
                                    {isCurrentPlan ? (
                                        <button
                                            onClick={handleManage}
                                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                        >
                                            Manage Subscription
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleUpgrade(plan.id)}
                                            className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                                        >
                                            {plan.price === 0 ? 'Downgrade' : 'Upgrade'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
