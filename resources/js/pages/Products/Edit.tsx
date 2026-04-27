import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import productRoutes from '@/routes/products';
import type { BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    stock: number;
}

interface Props {
    product: Product;
}

export default function Edit({ product }: Props) {

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Products',
            href: productRoutes.index().url,
        },
        {
            title: 'Edit Product',
            href: productRoutes.edit(product.id).url,
        },
    ];

    const { data, setData, put, processing } = useForm({
        name: product.name || '',
        price: product.price || 0,
        description: product.description || '',
        stock: product.stock || 0,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(productRoutes.update(product.id).url);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit ${product.name}`} />

            <div className="flex flex-1 flex-col gap-4 p-4">
                <div className="mx-auto w-full max-w-2xl">

                    <Card>
                        <CardHeader>
                            <CardTitle>Edit Product</CardTitle>
                            <CardDescription>
                                Update product details including stock
                            </CardDescription>
                        </CardHeader>

                        <form onSubmit={handleSubmit}>
                            <CardContent className="space-y-4">

                                {/* NAME */}
                                <div className="space-y-2">
                                    <Label>Product Name</Label>
                                    <Input
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                    />
                                </div>

                                {/* PRICE */}
                                <div className="space-y-2">
                                    <Label>Price</Label>
                                    <Input
                                        type="number"
                                        value={data.price}
                                        onChange={(e) =>
                                            setData('price', Number(e.target.value))
                                        }
                                    />
                                </div>

                                {/* STOCK ⭐ FIXED */}
                                <div className="space-y-2">
                                    <Label>Stock</Label>
                                    <Input
                                        type="number"
                                        value={data.stock}
                                        onChange={(e) =>
                                            setData('stock', Number(e.target.value))
                                        }
                                    />
                                </div>

                                {/* DESCRIPTION */}
                                <div className="space-y-2">
                                    <Label>Description</Label>
                                    <Textarea
                                        value={data.description}
                                        onChange={(e) =>
                                            setData('description', e.target.value)
                                        }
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
                                    {processing ? 'Saving...' : 'Save Changes'}
                                </Button>
                            </CardFooter>
                        </form>

                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}