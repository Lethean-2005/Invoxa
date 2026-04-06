import PublicLayout from '@/Layouts/PublicLayout';
import CurrencyDisplay from '@/Components/CurrencyDisplay';
import { Head } from '@inertiajs/react';
import { Payment } from '@/types';

interface Props {
    payment: Payment;
    invoiceNumber: string;
    receiptUrl?: string;
}

export default function PaymentSuccess({ payment, invoiceNumber, receiptUrl }: Props) {
    return (
        <PublicLayout>
            <Head title="Payment Successful" />

            <div className="flex flex-col items-center py-12 text-center">
                {/* Animated Checkmark */}
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                    <svg
                        className="h-10 w-10 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        style={{
                            strokeDasharray: 50,
                            strokeDashoffset: 50,
                            animation: 'checkmark 0.6s ease-in-out 0.3s forwards',
                        }}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>

                <style>{`
                    @keyframes checkmark {
                        to {
                            stroke-dashoffset: 0;
                        }
                    }
                `}</style>

                <h1 className="mt-6 text-2xl font-bold text-gray-900">Payment Successful!</h1>
                <p className="mt-2 text-gray-600">
                    Thank you for your payment for invoice{' '}
                    <span className="font-medium">{invoiceNumber}</span>.
                </p>

                <div className="mt-8 w-full max-w-sm rounded-xl border border-gray-200 bg-gray-50 p-6">
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Amount Paid</span>
                            <span className="font-semibold text-gray-900">
                                <CurrencyDisplay amount={payment.amount} currency={payment.currency} />
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Payment Method</span>
                            <span className="font-medium capitalize text-gray-900">{payment.method}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Date</span>
                            <span className="text-gray-900">
                                {new Date(payment.paid_at).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Status</span>
                            <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700">
                                Paid
                            </span>
                        </div>
                    </div>
                </div>

                {receiptUrl && (
                    <a
                        href={receiptUrl}
                        className="mt-6 inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-2.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                    >
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                            />
                        </svg>
                        Download Receipt
                    </a>
                )}
            </div>
        </PublicLayout>
    );
}
