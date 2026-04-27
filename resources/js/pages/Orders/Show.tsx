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
                return 'bg-green-100 text-green-700';
            case 'pending':
                return 'bg-yellow-100 text-yellow-700';
            case 'cancelled':
                return 'bg-red-100 text-red-700';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    };

    // Calculate subtotal for each item (quantity × price)
    const calculateItemSubtotal = (item: OrderItem) => {
        return item.quantity * item.price;
    };

    // Calculate grand total from all items
    const grandTotal = order.items.reduce((sum, item) => {
        return sum + (item.quantity * item.price);
    }, 0);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Order #${order.id}`} />

            <div className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto">

                {/* HEADER */}
                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Order #{order.id}</CardTitle>

                        <Link href="/orders">
                            <Button variant="outline">Back</Button>
                        </Link>
                    </CardHeader>

                    <CardContent className="grid grid-cols-2 gap-4 text-sm">

                        <div>
                            <p className="text-gray-500">Customer</p>
                            <p className="font-medium">
                                {order.user?.name ?? 'N/A'}
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-500">Status</p>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(order.status)}`}>
                                {order.status}
                            </span>
                        </div>

                        <div>
                            <p className="text-gray-500">Date</p>
                            <p>{order.created_at}</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Order ID</p>
                            <p>#{order.id}</p>
                        </div>

                    </CardContent>
                </Card>

                {/* ITEMS WITH CALCULATED SUBTOTAL */}
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Order Items</CardTitle>
                    </CardHeader>

                    <CardContent className="p-0">

                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Subtotal</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {order.items.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center py-10 text-gray-500">
                                            No items found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    order.items.map(item => {
                                        const subtotal = calculateItemSubtotal(item);
                                        return (
                                            <TableRow key={item.id}>
                                                <TableCell className="font-medium">
                                                    {item.product_name}
                                                </TableCell>

                                                <TableCell>{item.quantity}</TableCell>

                                                <TableCell>
                                                    ₱{Number(item.price).toLocaleString()}
                                                </TableCell>

                                                <TableCell className="font-semibold text-primary">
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
                <Card className="shadow-sm">
                    <CardContent className="flex justify-between items-center p-6">
                        <span className="text-lg font-medium">
                            Total Amount
                        </span>

                        <div className="text-right">
                            <span className="text-2xl font-bold text-green-600">
                                ₱{grandTotal.toLocaleString()}
                            </span>
                            <p className="text-xs text-gray-500 mt-1">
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