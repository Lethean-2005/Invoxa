import { InvoiceItem } from '@/types';
import { TrashIcon } from '@heroicons/react/24/outline';

interface LineItemRowProps {
    index: number;
    item: Partial<InvoiceItem>;
    onChange: (index: number, field: string, value: string | number) => void;
    onRemove: (index: number) => void;
    errors?: Record<string, string>;
}

export default function LineItemRow({ index, item, onChange, onRemove, errors }: LineItemRowProps) {
    const amount = (item.quantity || 0) * (item.unit_price || 0);

    return (
        <tr className="border-b border-gray-100">
            <td className="py-2 pr-2">
                <input
                    type="text"
                    value={item.description || ''}
                    onChange={(e) => onChange(index, 'description', e.target.value)}
                    placeholder="Item description"
                    className="w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
                {errors?.[`items.${index}.description`] && (
                    <p className="mt-1 text-xs text-red-600">{errors[`items.${index}.description`]}</p>
                )}
            </td>
            <td className="w-24 px-2 py-2">
                <input
                    type="number"
                    value={item.quantity ?? ''}
                    onChange={(e) => onChange(index, 'quantity', parseFloat(e.target.value) || 0)}
                    placeholder="1"
                    min="0"
                    step="any"
                    className="w-full rounded-md border-gray-300 text-right text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
                {errors?.[`items.${index}.quantity`] && (
                    <p className="mt-1 text-xs text-red-600">{errors[`items.${index}.quantity`]}</p>
                )}
            </td>
            <td className="w-32 px-2 py-2">
                <input
                    type="number"
                    value={item.unit_price ?? ''}
                    onChange={(e) => onChange(index, 'unit_price', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className="w-full rounded-md border-gray-300 text-right text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
                {errors?.[`items.${index}.unit_price`] && (
                    <p className="mt-1 text-xs text-red-600">{errors[`items.${index}.unit_price`]}</p>
                )}
            </td>
            <td className="w-28 px-2 py-2 text-right text-sm font-medium text-gray-900">
                ${amount.toFixed(2)}
            </td>
            <td className="w-12 py-2 pl-2">
                <button
                    type="button"
                    onClick={() => onRemove(index)}
                    className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
                >
                    <TrashIcon className="h-4 w-4" />
                </button>
            </td>
        </tr>
    );
}
