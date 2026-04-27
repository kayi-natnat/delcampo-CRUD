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

    // Format date nicely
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

            <div className="p-4 md:p-8 space-y-6 max-w-4xl mx-auto">
                
                {/* HEADER SECTION */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Package className="h-6 w-6 text-primary" />
                            <h1 className="text-3xl font-bold tracking-tight">
                                Order Item #{item.id}
                            </h1>
                        </div>
                        <p className="text-muted-foreground">
                            Detailed information about this order item
                        </p>
                    </div>
                    
                    <Link href="/order-items">
                        <Button variant="outline" className="gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Items
                        </Button>
                    </Link>
                </div>

                {/* MAIN DETAIL CARD */}
                <Card className="overflow-hidden">
                    <div className="bg-gradient-to-r from-primary/5 to-transparent border-b">
                        <CardHeader>
                            <CardTitle className="text-2xl">Item Details</CardTitle>
                            <CardDescription>
                                Complete information for this order item
                            </CardDescription>
                        </CardHeader>
                    </div>

                    <CardContent className="pt-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            
                            {/* Left Column */}
                            <div className="space-y-6">
                                {/* Order Information */}
                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                                        Order Information
                                    </h3>
                                    
                                    <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Hash className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm text-muted-foreground">Order ID</span>
                                            </div>
                                            <Link 
                                                href={`/orders/${item.order_id}`}
                                                className="font-mono font-medium text-primary hover:underline"
                                            >
                                                #{item.order_id}
                                            </Link>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm text-muted-foreground">Date Created</span>
                                            </div>
                                            <span className="text-sm font-medium">
                                                {formattedDate}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Product Information */}
                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                                        Product Information
                                    </h3>
                                    
                                    <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                                        <div>
                                            <span className="text-sm text-muted-foreground block mb-1">Product Name</span>
                                            <p className="font-semibold text-lg">{item.product_name}</p>
                                        </div>

                                        <div className="flex items-center justify-between pt-2">
                                            <span className="text-sm text-muted-foreground">Status</span>
                                            <Badge variant="secondary" className="gap-1">
                                                <Package className="h-3 w-3" />
                                                Active
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-6">
                                {/* Financial Details */}
                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                                        Financial Details
                                    </h3>
                                    
                                    <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg p-4 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm text-muted-foreground">Quantity</span>
                                            </div>
                                            <span className="text-xl font-bold">
                                                {item.quantity}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <DollarSign className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm text-muted-foreground">Unit Price</span>
                                            </div>
                                            <span className="text-lg font-semibold">
                                                ₱{Number(item.price).toLocaleString()}
                                            </span>
                                        </div>

                                        <div className="border-t pt-3 mt-2">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <TrendingUp className="h-4 w-4 text-green-600" />
                                                    <span className="text-sm font-semibold">Subtotal</span>
                                                </div>
                                                <span className="text-2xl font-bold text-green-600">
                                                    ₱{Number(item.subtotal).toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Additional Info */}
                                <div className="space-y-3">
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                                        Quick Actions
                                    </h3>
                                    
                                    <div className="flex gap-3">
                                        <Link href={`/orders/${item.order_id}`} className="flex-1">
                                            <Button variant="outline" className="w-full gap-2">
                                                <ShoppingBag className="h-4 w-4" />
                                                View Full Order
                                            </Button>
                                        </Link>
                                        
                                        <Link href="/order-items" className="flex-1">
                                            <Button variant="ghost" className="w-full gap-2">
                                                <Package className="h-4 w-4" />
                                                All Items
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* SUMMARY CARD */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Order Summary</CardTitle>
                        <CardDescription>
                            Quick overview of this item in the order
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-primary">
                                    {item.quantity}
                                </p>
                                <p className="text-xs text-muted-foreground">Units</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-primary">
                                    ₱{Number(item.price).toLocaleString()}
                                </p>
                                <p className="text-xs text-muted-foreground">Unit Price</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-green-600">
                                    ₱{Number(item.subtotal).toLocaleString()}
                                </p>
                                <p className="text-xs text-muted-foreground">Total</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-primary">
                                    #{item.order_id}
                                </p>
                                <p className="text-xs text-muted-foreground">Order Number</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

            </div>
        </AppLayout>
    );
}