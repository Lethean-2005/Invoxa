import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DataTable from '@/Components/DataTable';
import Pagination from '@/Components/Pagination';
import SearchInput from '@/Components/SearchInput';
import EmptyState from '@/Components/EmptyState';
import { Head, Link, router } from '@inertiajs/react';
import { Client, PaginatedData } from '@/types';
import { PlusIcon } from '@heroicons/react/24/outline';

interface Props {
    clients: PaginatedData<Client>;
    filters: { search: string };
}

export default function ClientsIndex({ clients, filters }: Props) {
    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'company', label: 'Company', render: (c: Client) => c.company || '-' },
        { key: 'phone', label: 'Phone', render: (c: Client) => c.phone || '-' },
    ];

    const handleSearch = (value: string) => {
        router.get(
            route('clients.index'),
            { search: value || undefined },
            { preserveState: true, replace: true },
        );
    };

    const handleRowClick = (client: Client) => {
        router.visit(route('clients.show', client.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">Clients</h2>
                    <Link
                        href={route('clients.create')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                    >
                        <PlusIcon className="h-4 w-4" />
                        Add Client
                    </Link>
                </div>
            }
        >
            <Head title="Clients" />

            <div className="mb-4 max-w-sm">
                <SearchInput
                    value={filters.search || ''}
                    onChange={handleSearch}
                    placeholder="Search clients..."
                />
            </div>

            {clients.data.length === 0 ? (
                <EmptyState
                    title="No clients yet"
                    description="Get started by adding your first client."
                    actionLabel="Add Client"
                    actionHref={route('clients.create')}
                />
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        data={clients.data as any[]}
                        onRowClick={(item) => handleRowClick(item as Client)}
                    />
                    <Pagination links={clients.links} meta={clients.meta} />
                </>
            )}
        </AuthenticatedLayout>
    );
}
