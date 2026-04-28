import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Orders', href: '/orders' },
    { title: 'Create Order', href: '/orders/create' },
];

type Product = {
    id: number;
    name: string;
    price: number;
    stock: number;
};

type Item = {
    product_id: number;
    name: string;
    price: number;
    stock: number;
    quantity: number;
};

export default function Create() {
    const { products } = usePage<{ products: Product[] }>().props;

    const [items, setItems] = useState<Item[]>([]);

    const addItem = () => {
        setItems([
            ...items,
            {
                product_id: 0,
                name: '',
                price: 0,
                stock: 0,
                quantity: 1,
            },
        ]);
    };

    const updateItem = (index: number, field: string, value: any) => {
        const updated = [...items];

        if (field === 'product') {
            const product = products.find(p => p.id === Number(value));

            if (product) {
                updated[index] = {
                    product_id: product.id,
                    name: product.name,
                    price: product.price,
                    stock: product.stock,
                    quantity: 1,
                };
            }
        } else {
            (updated[index] as any)[field] = value;
        }

        setItems(updated);
    };

    const removeItem = (index: number) => {
        setItems(items.filter((_, i) => i !== index));
    };

    const grandTotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const hasStockError = items.some(
        item => item.product_id && item.quantity > item.stock
    );

    const submit = () => {
        const payload = items.map(item => ({
            product_id: item.product_id,
            quantity: item.quantity,
        }));

        router.post('/orders', {
            items: payload,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Order" />

            <div className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto bg-orange-50 min-h-screen">

                {/* HEADER */}
                <Card className="border-orange-200 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-orange-800">
                            Create New Order
                        </CardTitle>

                        <Link href="/orders">
                            <Button
                                variant="outline"
                                className="border-orange-600 text-orange-700 hover:bg-orange-100"
                            >
                                Back
                            </Button>
                        </Link>
                    </CardHeader>
                </Card>

                {/* ITEMS */}
                <Card className="border-orange-200">
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle className="text-orange-800">
                            Order Items
                        </CardTitle>

                        <Button
                            onClick={addItem}
                            className="bg-orange-600 hover:bg-orange-700 text-white"
                        >
                            + Add Product
                        </Button>
                    </CardHeader>

                    <CardContent className="space-y-4">

                        {items.length === 0 && (
                            <div className="text-center py-10 text-orange-700">
                                No items added yet.
                            </div>
                        )}

                        {items.map((item, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-12 gap-3 items-end border border-orange-100 rounded-xl p-4 bg-white"
                            >

                                {/* PRODUCT */}
                                <div className="col-span-4">
                                    <label className="text-xs text-orange-700">
                                        Product
                                    </label>

                                    <Select
                                        onValueChange={(value) =>
                                            updateItem(index, 'product', value)
                                        }
                                    >
                                        <SelectTrigger className="border-orange-200 focus:ring-orange-500">
                                            <SelectValue placeholder="Select product" />
                                        </SelectTrigger>

                                        <SelectContent>
                                            {products.map(p => (
                                                <SelectItem
                                                    key={p.id}
                                                    value={String(p.id)}
                                                    disabled={p.stock === 0}
                                                >
                                                    {p.name} - ₱{p.price} (Stock: {p.stock})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* QTY */}
                                <div className="col-span-2">
                                    <label className="text-xs text-orange-700">
                                        Qty
                                    </label>

                                    <Input
                                        type="number"
                                        min={1}
                                        value={item.quantity}
                                        className="border-orange-200 focus:ring-orange-500"
                                        onChange={(e) =>
                                            updateItem(
                                                index,
                                                'quantity',
                                                Number(e.target.value)
                                            )
                                        }
                                    />

                                    {item.product_id && item.quantity > item.stock && (
                                        <p className="text-red-500 text-xs">
                                            Not enough stock
                                        </p>
                                    )}
                                </div>

                                {/* PRICE */}
                                <div className="col-span-2">
                                    <label className="text-xs text-orange-700">
                                        Price
                                    </label>

                                    <Input
                                        value={item.price}
                                        disabled
                                        className="bg-orange-50"
                                    />
                                </div>

                                {/* SUBTOTAL */}
                                <div className="col-span-2">
                                    <label className="text-xs text-orange-700">
                                        Subtotal
                                    </label>

                                    <Input
                                        value={item.price * item.quantity}
                                        disabled
                                        className="bg-orange-50 font-semibold text-orange-700"
                                    />
                                </div>

                                {/* REMOVE */}
                                <div className="col-span-2 flex justify-end">
                                    <Button
                                        variant="destructive"
                                        onClick={() => removeItem(index)}
                                    >
                                        Remove
                                    </Button>
                                </div>

                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* TOTAL */}
                <Card className="border-orange-200">
                    <CardContent className="flex justify-between items-center p-6">
                        <span className="text-lg font-medium text-orange-800">
                            Grand Total
                        </span>

                        <span className="text-2xl font-bold text-orange-600">
                            ₱{grandTotal.toLocaleString()}
                        </span>
                    </CardContent>
                </Card>

                {/* ACTION */}
                <div className="flex justify-end">
                    <Button
                        onClick={submit}
                        disabled={hasStockError || items.length === 0}
                        className="px-6 bg-orange-600 hover:bg-orange-700 text-white"
                    >
                        Create Order
                    </Button>
                </div>

            </div>
        </AppLayout>
    );
}