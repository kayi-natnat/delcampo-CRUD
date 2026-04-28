import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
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
import { ArrowLeft, Package, TrendingUp, ShoppingBag } from 'lucide-react';

interface Item {
    id: number;
    order_id: number;
    product_name: string;
    quantity: number;
    price: number;
    subtotal: number;
    created_at: string;
}

interface Props {
    items: Item[];
}

export default function Index({ items }: Props) {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalRevenue = items.reduce((sum, item) => sum + item.subtotal, 0);
    const uniqueOrders = new Set(items.map(item => item.order_id)).size;

    const getItemSubtotal = (item: Item) => {
        return item.subtotal || (item.quantity * item.price);
    };

    return (
        <AppLayout>
            <Head title="Order Items" />

            <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto bg-orange-50 min-h-screen">

                {/* HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-orange-800">
                            Order Items
                        </h1>
                        <p className="text-orange-700 mt-1">
                            View all items from your orders
                        </p>
                    </div>

                    <Link href="/orders">
                        <Button
                            variant="outline"
                            className="gap-2 border-orange-600 text-orange-700 hover:bg-orange-100"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Orders
                        </Button>
                    </Link>
                </div>

                {/* STATS */}
                <div className="grid gap-4 md:grid-cols-3">

                    <Card className="border-orange-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-orange-700">
                                Total Items Sold
                            </CardTitle>
                            <ShoppingBag className="h-4 w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-800">
                                {totalItems}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Across all orders
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-orange-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-orange-700">
                                Total Revenue
                            </CardTitle>
                            <TrendingUp className="h-4 w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-800">
                                ₱{totalRevenue.toLocaleString()}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                From all items
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-orange-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-orange-700">
                                Unique Orders
                            </CardTitle>
                            <Package className="h-4 w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-orange-800">
                                {uniqueOrders}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Orders with items
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* TABLE */}
                <Card className="border-orange-200">
                    <CardHeader>
                        <CardTitle className="text-orange-800">
                            Order Items List
                        </CardTitle>
                        <CardDescription>
                            Showing {items.length} item{items.length !== 1 ? 's' : ''} from your orders
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-orange-100">
                                        <TableHead className="w-24">Order #</TableHead>
                                        <TableHead>Product Name</TableHead>
                                        <TableHead className="w-20 text-center">Quantity</TableHead>
                                        <TableHead className="w-32 text-right">Unit Price</TableHead>
                                        <TableHead className="w-32 text-right">Subtotal</TableHead>
                                        <TableHead className="w-40">Date</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {items.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-center py-12">
                                                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                                    <Package className="h-12 w-12 opacity-50 text-orange-500" />
                                                    <p className="text-lg font-medium">
                                                        No order items found
                                                    </p>
                                                    <p className="text-sm">
                                                        Start by creating your first order
                                                    </p>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        items.map((item) => {
                                            const subtotal = getItemSubtotal(item);

                                            return (
                                                <TableRow
                                                    key={item.id}
                                                    className="hover:bg-orange-50 transition-colors"
                                                >
                                                    <TableCell className="font-mono font-medium">
                                                        <Link
                                                            href={`/orders/${item.order_id}`}
                                                            className="text-orange-700 hover:underline"
                                                        >
                                                            #{item.order_id}
                                                        </Link>
                                                    </TableCell>

                                                    <TableCell className="font-medium">
                                                        {item.product_name}
                                                    </TableCell>

                                                    <TableCell className="text-center">
                                                        <span className="inline-flex items-center justify-center px-2 py-1 rounded-md bg-orange-100 text-orange-800">
                                                            {item.quantity}
                                                        </span>
                                                    </TableCell>

                                                    <TableCell className="text-right text-muted-foreground">
                                                        ₱{Number(item.price).toLocaleString()}
                                                    </TableCell>

                                                    <TableCell className="text-right font-semibold text-orange-700">
                                                        ₱{subtotal.toLocaleString()}
                                                    </TableCell>

                                                    <TableCell className="text-muted-foreground text-sm">
                                                        {new Date(item.created_at).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'short',
                                                            day: 'numeric',
                                                        })}
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}