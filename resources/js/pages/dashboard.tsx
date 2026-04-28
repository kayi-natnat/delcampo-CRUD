import { Head } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4 bg-orange-50 min-h-screen">

                {/* TOP CARDS */}
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">

                    <div className="relative aspect-video overflow-hidden rounded-xl border border-orange-200 bg-white shadow-sm">
                        <div className="absolute top-3 left-4 text-sm font-semibold text-orange-800">
                            Total Orders
                        </div>
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-orange-300/40" />
                    </div>

                    <div className="relative aspect-video overflow-hidden rounded-xl border border-orange-200 bg-white shadow-sm">
                        <div className="absolute top-3 left-4 text-sm font-semibold text-orange-800">
                            Total Products
                        </div>
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-orange-300/40" />
                    </div>

                    <div className="relative aspect-video overflow-hidden rounded-xl border border-orange-200 bg-white shadow-sm">
                        <div className="absolute top-3 left-4 text-sm font-semibold text-orange-800">
                            Revenue
                        </div>
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-orange-300/40" />
                    </div>

                </div>

                {/* MAIN PANEL */}
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-orange-200 bg-white shadow-sm md:min-h-min">
                    <div className="absolute top-4 left-4 text-lg font-bold text-orange-800">
                        Dashboard Overview
                    </div>

                    <PlaceholderPattern className="absolute inset-0 size-full stroke-orange-300/30" />
                </div>

            </div>
        </AppLayout>
    );
}