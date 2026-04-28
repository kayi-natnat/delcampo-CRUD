import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Orders', href: '/orders' },
];

interface Order {
    id: number;
    status: string;
    total_amount: number;
    created_at: string;
    user: {
        name: string;
    };
}

interface Props {
    orders: {
        data: Order[];
        links: any[];
    };
}

export default function Index({ orders }: Props) {

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'completed':
                return 'bg-orange-100 text-orange-700';
            case 'pending':
                return 'bg-amber-100 text-amber-700';
            case 'cancelled':
                return 'bg-red-100 text-red-700';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Orders" />

            <div className="p-4 md:p-8 space-y-6 max-w-6xl mx-auto bg-orange-50 min-h-screen">

                {/* HEADER */}
                <Card className="border-orange-200">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-orange-800">
                            Orders List
                        </CardTitle>

                        <Link href="/orders/create">
                            <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                                Create Order
                            </Button>
                        </Link>
                    </CardHeader>
                </Card>

                {/* TABLE */}
                <Card className="border-orange-200">
                    <CardContent className="p-0">

                        <Table>
                            <TableHeader>
                                <TableRow className="bg-orange-100">
                                    <TableHead>#</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {orders.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center py-10 text-orange-700">
                                            No orders found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    orders.data.map(order => (
                                        <TableRow
                                            key={order.id}
                                            className="hover:bg-orange-50 transition-colors"
                                        >

                                            <TableCell className="font-medium text-orange-800">
                                                #{order.id}
                                            </TableCell>

                                            <TableCell>
                                                {order.user?.name ?? 'N/A'}
                                            </TableCell>

                                            <TableCell>
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(order.status)}`}
                                                >
                                                    {order.status}
                                                </span>
                                            </TableCell>

                                            <TableCell className="font-semibold text-orange-700">
                                                ₱{Number(order.total_amount).toLocaleString()}
                                            </TableCell>

                                            <TableCell>
                                                {order.created_at}
                                            </TableCell>

                                            <TableCell className="text-right space-x-2">

                                                {/* VIEW */}
                                                <Link href={`/orders/${order.id}`}>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="border-orange-300 text-orange-700 hover:bg-orange-100"
                                                    >
                                                        View
                                                    </Button>
                                                </Link>

                                                {/* EDIT */}
                                                <Link href={`/orders/${order.id}/edit`}>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="border-orange-300 text-orange-700 hover:bg-orange-100"
                                                    >
                                                        Edit
                                                    </Button>
                                                </Link>

                                                {/* INVOICE */}
                                                <a
                                                    href={`/orders/${order.id}/invoice`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Button
                                                        size="sm"
                                                        className="bg-orange-600 hover:bg-orange-700 text-white"
                                                    >
                                                        Invoice
                                                    </Button>
                                                </a>

                                            </TableCell>

                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>

                    </CardContent>
                </Card>

                {/* PAGINATION */}
                <div className="flex justify-center gap-2 flex-wrap">
                    {orders.links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.url || '#'}
                            className={`px-3 py-1 rounded border text-sm ${
                                link.active
                                    ? 'bg-orange-600 text-white border-orange-600'
                                    : 'bg-white text-orange-700 border-orange-200'
                            } ${!link.url ? 'opacity-50 pointer-events-none' : ''}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>

            </div>
        </AppLayout>
    );
}