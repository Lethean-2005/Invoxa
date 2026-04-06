import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatCard from '@/Components/StatCard';
import CurrencyDisplay from '@/Components/CurrencyDisplay';
import { Head } from '@inertiajs/react';
import { DashboardStats, MonthlyRevenue, ActivityLog } from '@/types';
import {
    BanknotesIcon,
    ClockIcon,
    CheckCircleIcon,
    ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart,
} from 'recharts';

interface Props {
    stats: DashboardStats;
    monthlyRevenue: MonthlyRevenue[];
    recentActivity: ActivityLog[];
}

export default function Dashboard({ stats, monthlyRevenue, recentActivity }: Props) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">Dashboard</h2>
            }
        >
            <Head title="Dashboard" />

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Revenue"
                    value={`$${stats.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                    icon={BanknotesIcon}
                    color="green"
                />
                <StatCard
                    title="Pending Invoices"
                    value={stats.pendingInvoices}
                    icon={ClockIcon}
                    color="yellow"
                />
                <StatCard
                    title="Paid Invoices"
                    value={stats.paidInvoices}
                    icon={CheckCircleIcon}
                    color="indigo"
                />
                <StatCard
                    title="Overdue Invoices"
                    value={stats.overdueInvoices}
                    icon={ExclamationTriangleIcon}
                    color="red"
                />
            </div>

            {/* Revenue Chart */}
            <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-semibold text-gray-900">Revenue Overview</h3>
                <div className="mt-4 h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={monthlyRevenue}>
                            <defs>
                                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis
                                dataKey="month"
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={(v) => `$${v.toLocaleString()}`}
                            />
                            <Tooltip
                                formatter={(value: any) => [
                                    `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
                                    'Revenue',
                                ]}
                                contentStyle={{
                                    borderRadius: '8px',
                                    border: '1px solid #e5e7eb',
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke="#6366f1"
                                strokeWidth={2}
                                fill="url(#revenueGradient)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-semibold text-gray-900">Recent Activity</h3>
                {recentActivity.length === 0 ? (
                    <p className="mt-4 text-sm text-gray-500">No recent activity.</p>
                ) : (
                    <ul className="mt-4 divide-y divide-gray-100">
                        {recentActivity.map((activity) => (
                            <li key={activity.id} className="flex items-start gap-3 py-3">
                                <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm text-gray-700">
                                        <span className="font-medium">{activity.action}</span>
                                        {activity.description && (
                                            <span className="text-gray-500"> - {activity.description}</span>
                                        )}
                                    </p>
                                    <p className="mt-0.5 text-xs text-gray-400">
                                        {new Date(activity.created_at).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                        })}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
