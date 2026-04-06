import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import CurrencyDisplay from '@/Components/CurrencyDisplay';
import { Head } from '@inertiajs/react';
import { MonthlyRevenue } from '@/types';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
} from 'recharts';

interface TopClient {
    id: number;
    name: string;
    email: string;
    total: number;
    invoiceCount: number;
}

interface Props {
    monthlyRevenue: MonthlyRevenue[];
    invoicesByStatus: Record<string, number>;
    topClients: TopClient[];
}

const STATUS_COLORS: Record<string, string> = {
    draft: '#9ca3af',
    sent: '#3b82f6',
    viewed: '#6366f1',
    paid: '#22c55e',
    overdue: '#ef4444',
    cancelled: '#6b7280',
};

export default function ReportsIndex({ monthlyRevenue, invoicesByStatus, topClients }: Props) {
    const pieData = Object.entries(invoicesByStatus).map(([name, value]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        value,
        color: STATUS_COLORS[name] || '#9ca3af',
    }));

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">Reports</h2>
            }
        >
            <Head title="Reports" />

            <div className="space-y-6">
                {/* Revenue Bar Chart */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="text-base font-semibold text-gray-900">Monthly Revenue</h3>
                    <div className="mt-4 h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyRevenue}>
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
                                    }}
                                />
                                <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Invoice Status Pie */}
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <h3 className="text-base font-semibold text-gray-900">Invoices by Status</h3>
                        <div className="mt-4 h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={90}
                                        paddingAngle={2}
                                        dataKey="value"
                                        nameKey="name"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={index} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Top Clients */}
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <h3 className="text-base font-semibold text-gray-900">Top Clients</h3>
                        {topClients.length === 0 ? (
                            <p className="mt-4 text-sm text-gray-500">No client data yet.</p>
                        ) : (
                            <table className="mt-4 min-w-full">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="pb-2 text-left text-xs font-semibold uppercase text-gray-500">
                                            Client
                                        </th>
                                        <th className="pb-2 text-right text-xs font-semibold uppercase text-gray-500">
                                            Invoices
                                        </th>
                                        <th className="pb-2 text-right text-xs font-semibold uppercase text-gray-500">
                                            Revenue
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {topClients.map((client) => (
                                        <tr key={client.id}>
                                            <td className="py-3">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {client.name}
                                                </div>
                                                <div className="text-xs text-gray-500">{client.email}</div>
                                            </td>
                                            <td className="py-3 text-right text-sm text-gray-600">
                                                {client.invoiceCount}
                                            </td>
                                            <td className="py-3 text-right text-sm font-medium text-gray-900">
                                                <CurrencyDisplay amount={client.total} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
