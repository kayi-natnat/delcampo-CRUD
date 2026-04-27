import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import productRoutes from '@/routes/products';
import type { BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: productRoutes.index().url,
    },
    {
        title: 'Create Product',
        href: productRoutes.create().url,
    },
];

export default function Create() {

    const { data, setData, post, processing } = useForm({
        name: '',
        price: '',
        description: '',
        stock: '', // ✅ ADDED STOCK
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(productRoutes.store().url);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Product" />

            <div className="flex flex-1 flex-col gap-4 p-4">
                <div className="mx-auto w-full max-w-2xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>Create New Product</CardTitle>
                            <CardDescription>
                                Add a product with stock quantity
                            </CardDescription>
                        </CardHeader>

                        <form onSubmit={handleSubmit}>
                            <CardContent className="space-y-4">

                                {/* NAME */}
                                <div className="space-y-2">
                                    <Label htmlFor="name">Product Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Enter product name"
                                    />
                                </div>

                                {/* PRICE */}
                                <div className="space-y-2">
                                    <Label htmlFor="price">Price (PHP)</Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        placeholder="0.00"
                                    />
                                </div>

                                {/* STOCK ⭐ NEW */}
                                <div className="space-y-2">
                                    <Label htmlFor="stock">Stock Quantity</Label>
                                    <Input
                                        id="stock"
                                        type="number"
                                        min="0"
                                        value={data.stock}
                                        onChange={(e) => setData('stock', e.target.value)}
                                        placeholder="Enter stock quantity"
                                    />
                                </div>

                                {/* DESCRIPTION */}
                                <div className="space-y-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        placeholder="Enter product description"
                                        rows={4}
                                    />
                                </div>

                            </CardContent>

                            <CardFooter className="flex justify-end gap-2 border-t pt-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => window.history.back()}
                                >
                                    Cancel
                                </Button>

                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Creating...' : 'Create Product'}
                                </Button>
                            </CardFooter>
                        </form>

                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}