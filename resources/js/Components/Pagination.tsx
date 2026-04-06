import { Link } from '@inertiajs/react';
import { PaginatedData } from '@/types';

interface PaginationProps {
    links: PaginatedData<unknown>['links'];
    meta: PaginatedData<unknown>['meta'];
}

export default function Pagination({ links, meta }: PaginationProps) {
    if (meta.last_page <= 1) return null;

    return (
        <div className="flex items-center justify-between border-t border-gray-200 px-2 py-3">
            <div className="text-sm text-gray-500">
                Showing {meta.from ?? 0} to {meta.to ?? 0} of {meta.total} results
            </div>
            <div className="flex gap-1">
                {links.prev ? (
                    <Link
                        href={links.prev}
                        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Previous
                    </Link>
                ) : (
                    <span className="cursor-not-allowed rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-400">
                        Previous
                    </span>
                )}
                {links.next ? (
                    <Link
                        href={links.next}
                        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Next
                    </Link>
                ) : (
                    <span className="cursor-not-allowed rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-400">
                        Next
                    </span>
                )}
            </div>
        </div>
    );
}
