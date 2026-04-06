import { ComponentType, SVGProps } from 'react';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    trend?: number;
    color: 'indigo' | 'green' | 'yellow' | 'red' | 'blue' | 'gray';
}

const colorClasses: Record<StatCardProps['color'], { bg: string; icon: string }> = {
    indigo: { bg: 'bg-indigo-50', icon: 'text-indigo-600' },
    green: { bg: 'bg-green-50', icon: 'text-green-600' },
    yellow: { bg: 'bg-yellow-50', icon: 'text-yellow-600' },
    red: { bg: 'bg-red-50', icon: 'text-red-600' },
    blue: { bg: 'bg-blue-50', icon: 'text-blue-600' },
    gray: { bg: 'bg-gray-50', icon: 'text-gray-600' },
};

export default function StatCard({ title, value, icon: Icon, trend, color }: StatCardProps) {
    const colors = colorClasses[color];

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${colors.bg}`}>
                    <Icon className={`h-6 w-6 ${colors.icon}`} />
                </div>
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-500">{title}</p>
                    <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold text-gray-900">{value}</p>
                        {trend !== undefined && (
                            <span
                                className={`text-sm font-medium ${
                                    trend >= 0 ? 'text-green-600' : 'text-red-600'
                                }`}
                            >
                                {trend >= 0 ? '+' : ''}
                                {trend}%
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
