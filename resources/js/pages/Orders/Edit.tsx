import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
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

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Orders', href: '/orders' },
    { title: 'Edit Order', href: '#' },
];

interface OrderItem {
    id: number;
    product_id: number;
    quantity: number;
    price: number;
}

interface Order {
    id: number;
    status: string;
    total_amount: number;
    user: {
        name: string;
    };
    items: OrderItem[];
}

interface PageProps {
    order: Order;
}

export default function Edit() {
    const { order } = usePage<PageProps>().props;

    const [status, setStatus] = useState(order.status);

    const submit = () => {
        router.put(`/orders/${order.id}`, {
            status: status,
        });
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

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Order #${order.id}`} />

            <div className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto">

                {/* HEADER */}
                <Card>
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle>Edit Order #{order.id}</CardTitle>

                        <Link href="/orders">
                            <Button variant="outline">Back</Button>
                        </Link>
                    </CardHeader>
                </Card>

                {/* ORDER INFO */}
                <Card>
                    <CardHeader>
                        <CardTitle>Order Information</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">

                        <div>
                            <p className="text-sm text-gray-500">Customer</p>
                            <p className="font-medium">
                                {order.user?.name ?? 'N/A'}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500 mb-1">Status</p>

                            <Select value={status} onValueChange={setStatus}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="pending">
                                        Pending
                                    </SelectItem>
                                    <SelectItem value="completed">
                                        Completed
                                    </SelectItem>
                                    <SelectItem value="cancelled">
                                        Cancelled
                                    </SelectItem>
                                </SelectContent>
                            </Select>

                            <div className="mt-2">
                                <span className={`px-3 py-1 text-xs rounded-full font-semibold ${getStatusStyle(status)}`}>
                                    {status}
                                </span>
                            </div>
                        </div>

                    </CardContent>
                </Card>

                {/* ITEMS (READ ONLY) */}
                <Card>
                    <CardHeader>
                        <CardTitle>Order Items</CardTitle>
                    </CardHeader>

                    <CardContent className="p-0">

                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product ID</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Subtotal</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {order.items.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center py-6">
                                            No items
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    order.items.map(item => (
                                        <TableRow key={item.id}>
                                            <TableCell>{item.product_id}</TableCell>
                                            <TableCell>{item.quantity}</TableCell>
                                            <TableCell>
                                                ₱{Number(item.price).toLocaleString()}
                                            </TableCell>
                                            <TableCell>
                                                ₱{(item.price * item.quantity).toLocaleString()}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>

                    </CardContent>
                </Card>

                {/* TOTAL */}
                <Card>
                    <CardContent className="flex justify-between p-6">
                        <span className="text-lg font-medium">
                            Total Amount
                        </span>

                        <span className="text-2xl font-bold text-green-600">
                            ₱{Number(order.total_amount).toLocaleString()}
                        </span>
                    </CardContent>
                </Card>

                {/* ACTION */}
                <div className="flex justify-end">
                    <Button onClick={submit}>
                        Update Order
                    </Button>
                </div>

            </div>
        </AppLayout>
    );
}