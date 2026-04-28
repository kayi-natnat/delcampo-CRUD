import { Head, Link, router, usePage } from '@inertiajs/react';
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
    { title: 'Details', href: '#' },
];

interface OrderItem {
    id: number;
    product_name: string;
    quantity: number;
    price: number;
    subtotal: number;
}

interface Order {
    id: number;
    status: string;
    total_amount: number;
    created_at: string;
    user: {
        name: string;
    };
    items: OrderItem[];
}

interface PageProps {
    order: Order;
}

export default function Show() {
    const { order } = usePage<PageProps>().props;

    const cancelOrder = () => {
        if (confirm('Cancel this order?')) {
            router.put(`/orders/${order.id}`, {
                status: 'cancelled',
            });
        }
    };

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

    const calculateItemSubtotal = (item: OrderItem) => {
        return item.quantity * item.price;
    };

    const grandTotal = order.items.reduce((sum, item) => {
        return sum + (item.quantity * item.price);
    }, 0);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Order #${order.id}`} />

            <div className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto bg-orange-50 min-h-screen">

                {/* HEADER */}
                <Card className="shadow-sm border-orange-200">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-orange-800">
                            Order #{order.id}
                        </CardTitle>

                        <Link href="/orders">
                            <Button
                                variant="outline"
                                className="border-orange-300 text-orange-700 hover:bg-orange-100"
                            >
                                Back
                            </Button>
                        </Link>
                    </CardHeader>

                    <CardContent className="grid grid-cols-2 gap-4 text-sm">

                        <div>
                            <p className="text-orange-600">Customer</p>
                            <p className="font-medium text-gray-800">
                                {order.user?.name ?? 'N/A'}
                            </p>
                        </div>

                        <div>
                            <p className="text-orange-600">Status</p>
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(order.status)}`}
                            >
                                {order.status}
                            </span>
                        </div>

                        <div>
                            <p className="text-orange-600">Date</p>
                            <p>{order.created_at}</p>
                        </div>

                        <div>
                            <p className="text-orange-600">Order ID</p>
                            <p className="font-medium text-orange-800">
                                #{order.id}
                            </p>
                        </div>

                    </CardContent>
                </Card>

                {/* ITEMS */}
                <Card className="shadow-sm border-orange-200">
                    <CardHeader>
                        <CardTitle className="text-orange-800">
                            Order Items
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="p-0">

                        <Table>
                            <TableHeader>
                                <TableRow className="bg-orange-100">
                                    <TableHead>Product</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Subtotal</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {order.items.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={4}
                                            className="text-center py-10 text-orange-600"
                                        >
                                            No items found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    order.items.map(item => {
                                        const subtotal = calculateItemSubtotal(item);

                                        return (
                                            <TableRow
                                                key={item.id}
                                                className="hover:bg-orange-50 transition-colors"
                                            >
                                                <TableCell className="font-medium">
                                                    {item.product_name}
                                                </TableCell>

                                                <TableCell>
                                                    {item.quantity}
                                                </TableCell>

                                                <TableCell>
                                                    ₱{Number(item.price).toLocaleString()}
                                                </TableCell>

                                                <TableCell className="font-semibold text-orange-700">
                                                    ₱{subtotal.toLocaleString()}
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                )}
                            </TableBody>
                        </Table>

                    </CardContent>
                </Card>

                {/* GRAND TOTAL */}
                <Card className="shadow-sm border-orange-200">
                    <CardContent className="flex justify-between items-center p-6">
                        <span className="text-lg font-medium text-orange-800">
                            Total Amount
                        </span>

                        <div className="text-right">
                            <span className="text-2xl font-bold text-orange-600">
                                ₱{grandTotal.toLocaleString()}
                            </span>
                            <p className="text-xs text-orange-500 mt-1">
                                Based on {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* ACTIONS */}
                <div className="flex justify-end">
                    {order.status === 'pending' && (
                        <Button
                            variant="destructive"
                            onClick={cancelOrder}
                        >
                            Cancel Order
                        </Button>
                    )}
                </div>

            </div>
        </AppLayout>
    );
}