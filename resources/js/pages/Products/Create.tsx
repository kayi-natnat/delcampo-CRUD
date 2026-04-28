import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import productRoutes from '@/routes/products';
import type { BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from '@/components/ui/card';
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
        stock: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(productRoutes.store().url);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Product" />

            <div className="flex flex-1 flex-col gap-4 p-4 bg-orange-50 min-h-screen">
                <div className="mx-auto w-full max-w-2xl">
                    <Card className="border-orange-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-orange-800">
                                Create New Product
                            </CardTitle>
                            <CardDescription className="text-orange-600">
                                Add a product with stock quantity
                            </CardDescription>
                        </CardHeader>

                        <form onSubmit={handleSubmit}>
                            <CardContent className="space-y-4">

                                {/* NAME */}
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-orange-700">
                                        Product Name
                                    </Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Enter product name"
                                        className="border-orange-200 focus:ring-orange-500"
                                    />
                                </div>

                                {/* PRICE */}
                                <div className="space-y-2">
                                    <Label htmlFor="price" className="text-orange-700">
                                        Price (PHP)
                                    </Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        placeholder="0.00"
                                        className="border-orange-200 focus:ring-orange-500"
                                    />
                                </div>

                                {/* STOCK */}
                                <div className="space-y-2">
                                    <Label htmlFor="stock" className="text-orange-700">
                                        Stock Quantity
                                    </Label>
                                    <Input
                                        id="stock"
                                        type="number"
                                        min="0"
                                        value={data.stock}
                                        onChange={(e) => setData('stock', e.target.value)}
                                        placeholder="Enter stock quantity"
                                        className="border-orange-200 focus:ring-orange-500"
                                    />
                                </div>

                                {/* DESCRIPTION */}
                                <div className="space-y-2">
                                    <Label htmlFor="description" className="text-orange-700">
                                        Description
                                    </Label>
                                    <Textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        placeholder="Enter product description"
                                        rows={4}
                                        className="border-orange-200 focus:ring-orange-500"
                                    />
                                </div>

                            </CardContent>

                            <CardFooter className="flex justify-end gap-2 border-t border-orange-100 pt-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => window.history.back()}
                                    className="border-orange-300 text-orange-700 hover:bg-orange-100"
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-orange-600 hover:bg-orange-700 text-white"
                                >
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