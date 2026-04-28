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

            <div className="flex flex-1 flex-col gap-4 p-4 bg-orange-50 min-h-screen">
                <div className="mx-auto w-full max-w-2xl">

                    <Card className="border-orange-200 shadow-sm">
                        <CardHeader className="bg-orange-100 border-b border-orange-200">
                            <CardTitle className="text-orange-800">
                                Edit Product
                            </CardTitle>
                            <CardDescription className="text-orange-700">
                                Update product details including stock
                            </CardDescription>
                        </CardHeader>

                        <form onSubmit={handleSubmit}>
                            <CardContent className="space-y-4 p-6 bg-white">

                                {/* NAME */}
                                <div className="space-y-2">
                                    <Label className="text-orange-700">
                                        Product Name
                                    </Label>
                                    <Input
                                        value={data.name}
                                        className="border-orange-200 focus:ring-orange-500"
                                        onChange={(e) => setData('name', e.target.value)}
                                    />
                                </div>

                                {/* PRICE */}
                                <div className="space-y-2">
                                    <Label className="text-orange-700">
                                        Price
                                    </Label>
                                    <Input
                                        type="number"
                                        value={data.price}
                                        className="border-orange-200 focus:ring-orange-500"
                                        onChange={(e) =>
                                            setData('price', Number(e.target.value))
                                        }
                                    />
                                </div>

                                {/* STOCK */}
                                <div className="space-y-2">
                                    <Label className="text-orange-700">
                                        Stock
                                    </Label>
                                    <Input
                                        type="number"
                                        value={data.stock}
                                        className="border-orange-200 focus:ring-orange-500"
                                        onChange={(e) =>
                                            setData('stock', Number(e.target.value))
                                        }
                                    />
                                </div>

                                {/* DESCRIPTION */}
                                <div className="space-y-2">
                                    <Label className="text-orange-700">
                                        Description
                                    </Label>
                                    <Textarea
                                        value={data.description}
                                        rows={4}
                                        className="border-orange-200 focus:ring-orange-500"
                                        onChange={(e) =>
                                            setData('description', e.target.value)
                                        }
                                    />
                                </div>

                            </CardContent>

                            <CardFooter className="flex justify-end gap-2 border-t border-orange-200 pt-6 bg-orange-50">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="border-orange-500 text-orange-700 hover:bg-orange-100"
                                    onClick={() => window.history.back()}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-orange-600 hover:bg-orange-700 text-white"
                                >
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