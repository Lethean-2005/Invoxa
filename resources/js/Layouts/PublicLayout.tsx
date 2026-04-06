import { DocumentTextIcon } from '@heroicons/react/24/outline';
import { PropsWithChildren } from 'react';

export default function PublicLayout({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen bg-white">
            <header className="border-b border-gray-100">
                <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-4">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500">
                        <DocumentTextIcon className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-lg font-semibold text-gray-400">Invoxa</span>
                </div>
            </header>
            <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
        </div>
    );
}
