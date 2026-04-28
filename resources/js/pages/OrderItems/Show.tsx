import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    ArrowLeft,
    Package,
    ShoppingBag,
    Hash,
    Calendar,
    DollarSign,
    TrendingUp
} from 'lucide-react';

interface Item {
    id: number;
    order_id: number;
    product_name: string;
    quantity: number;
    price: number;
    subtotal: number;
    created_at: string;
}

interface PageProps {
    item: Item;
}

export default function Show() {
    const { item } = usePage<PageProps>().props;

    const formattedDate = new Date(item.created_at).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    return (
        <AppLayout>
            <Head title={`Order Item #${item.id}`} />

            <div className="p-4 md:p-8 space-y-6 max-w-4xl mx-auto bg-orange-50 min-h-screen">

                {/* HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Package className="h-6 w-6 text-orange-600" />
                            <h1 className="text-3xl font-bold tracking-tight text-orange-800">
                                Order Item #{item.id}
                            </h1>
                        </div>
                        <p className="text-orange-700">
                            Detailed information about this order item
                        </p>
                    </div>

                    <Link href="/order-items">
                        <Button
                            variant="outline"
                            className="gap-2 border-orange-600 text-orange-700 hover:bg-orange-100"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Items
                        </Button>
                    </Link>
                </div>

                {/* MAIN CARD */}
                <Card className="border-orange-200 overflow-hidden">

                    <div className="bg-orange-100 border-b">
                        <CardHeader>
                            <CardTitle className="text-xl text-orange-800">
                                Item Details
                            </CardTitle>
                            <CardDescription>
                                Complete information for this order item
                            </CardDescription>
                        </CardHeader>
                    </div>

                    <CardContent className="pt-6">
                        <div className="grid gap-6 md:grid-cols-2">

                            {/* LEFT */}
                            <div className="space-y-6">

                                {/* Order Info */}
                                <div className="space-y-3">
                                    <h3 className="text-xs font-semibold uppercase tracking-wider text-orange-700">
                                        Order Information
                                    </h3>

                                    <div className="bg-white border border-orange-100 rounded-lg p-4 space-y-3">

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-orange-700">
                                                <Hash className="h-4 w-4" />
                                                <span className="text-sm">Order ID</span>
                                            </div>

                                            <Link
                                                href={`/orders/${item.order_id}`}
                                                className="font-mono font-medium text-orange-700 hover:underline"
                                            >
                                                #{item.order_id}
                                            </Link>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-orange-700">
                                                <Calendar className="h-4 w-4" />
                                                <span className="text-sm">Date</span>
                                            </div>

                                            <span className="text-sm font-medium text-gray-700">
                                                {formattedDate}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div className="space-y-3">
                                    <h3 className="text-xs font-semibold uppercase tracking-wider text-orange-700">
                                        Product Information
                                    </h3>

                                    <div className="bg-white border border-orange-100 rounded-lg p-4 space-y-3">

                                        <div>
                                            <span className="text-sm text-orange-700">Product Name</span>
                                            <p className="font-semibold text-lg text-gray-800">
                                                {item.product_name}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between pt-2">
                                            <span className="text-sm text-orange-700">Status</span>
                                            <Badge className="bg-orange-100 text-orange-700 border border-orange-200">
                                                <Package className="h-3 w-3 mr-1" />
                                                Active
                                            </Badge>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            {/* RIGHT */}
                            <div className="space-y-6">

                                {/* Financial */}
                                <div className="space-y-3">
                                    <h3 className="text-xs font-semibold uppercase tracking-wider text-orange-700">
                                        Financial Details
                                    </h3>

                                    <div className="bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-lg p-4 space-y-3">

                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-orange-700 flex items-center gap-2">
                                                <ShoppingBag className="h-4 w-4" />
                                                Quantity
                                            </span>
                                            <span className="text-xl font-bold text-orange-800">
                                                {item.quantity}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-orange-700 flex items-center gap-2">
                                                <DollarSign className="h-4 w-4" />
                                                Unit Price
                                            </span>
                                            <span className="font-semibold text-gray-800">
                                                ₱{Number(item.price).toLocaleString()}
                                            </span>
                                        </div>

                                        <div className="border-t pt-3 flex items-center justify-between">
                                            <span className="text-sm font-semibold text-orange-700 flex items-center gap-2">
                                                <TrendingUp className="h-4 w-4" />
                                                Subtotal
                                            </span>

                                            <span className="text-2xl font-bold text-orange-600">
                                                ₱{Number(item.subtotal).toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="space-y-3">
                                    <h3 className="text-xs font-semibold uppercase tracking-wider text-orange-700">
                                        Quick Actions
                                    </h3>

                                    <div className="flex gap-3">

                                        <Link href={`/orders/${item.order_id}`} className="flex-1">
                                            <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white gap-2">
                                                <ShoppingBag className="h-4 w-4" />
                                                View Order
                                            </Button>
                                        </Link>

                                        <Link href="/order-items" className="flex-1">
                                            <Button
                                                variant="outline"
                                                className="w-full border-orange-600 text-orange-700 hover:bg-orange-100 gap-2"
                                            >
                                                <Package className="h-4 w-4" />
                                                Items
                                            </Button>
                                        </Link>

                                    </div>
                                </div>

                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* SUMMARY */}
                <Card className="border-orange-200">
                    <CardHeader>
                        <CardTitle className="text-orange-800">
                            Order Summary
                        </CardTitle>
                        <CardDescription>
                            Quick overview of this item
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">

                            <div>
                                <p className="text-2xl font-bold text-orange-700">
                                    {item.quantity}
                                </p>
                                <p className="text-xs text-gray-500">Units</p>
                            </div>

                            <div>
                                <p className="text-2xl font-bold text-orange-700">
                                    ₱{Number(item.price).toLocaleString()}
                                </p>
                                <p className="text-xs text-gray-500">Unit Price</p>
                            </div>

                            <div>
                                <p className="text-2xl font-bold text-orange-600">
                                    ₱{Number(item.subtotal).toLocaleString()}
                                </p>
                                <p className="text-xs text-gray-500">Total</p>
                            </div>

                            <div>
                                <p className="text-2xl font-bold text-orange-700">
                                    #{item.order_id}
                                </p>
                                <p className="text-xs text-gray-500">Order</p>
                            </div>

                        </div>
                    </CardContent>
                </Card>

            </div>
        </AppLayout>
    );
}