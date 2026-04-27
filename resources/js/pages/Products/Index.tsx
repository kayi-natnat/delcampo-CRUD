import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import productRoutes from '@/routes/products';
import type { BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useState } from 'react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: productRoutes.index().url,
    },
];

interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    stock: number; // ⭐ ADDED STOCK
}

interface PageProps {
    products: Product[];
}

export default function Index() {

    const { products } = usePage<PageProps>().props;

    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const { delete: destroy, processing } = useForm();

    const handleDelete = (product: Product) => {
        setSelectedProduct(product);
        setIsDeleteDialogOpen(true);
    };

    const confirmDelete = () => {
        if (!selectedProduct) return;

        destroy(productRoutes.destroy(selectedProduct.id).url, {
            preserveScroll: true,
            onSuccess: () => setIsDeleteDialogOpen(false),
        });
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />

            <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">

                {/* HEADER */}
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold">Products</h2>

                    <Link href={productRoutes.create().url}>
                        <Button className="gap-2">
                            <PlusCircle className="h-4 w-4" />
                            New Product
                        </Button>
                    </Link>
                </div>

                {/* SEARCH */}
                <div className="flex gap-4">
                    <Input
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="max-w-sm"
                    />
                </div>

                {/* TABLE */}
                <Card>
                    <CardContent className="p-0">

                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Stock</TableHead> {/* ⭐ NEW */}
                                    <TableHead>Description</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {filteredProducts.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-8">
                                            No products found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredProducts.map((product) => (
                                        <TableRow key={product.id}>

                                            {/* NAME */}
                                            <TableCell className="font-medium">
                                                <Link
                                                    href={productRoutes.edit(product.id).url}
                                                    className="hover:underline"
                                                >
                                                    {product.name}
                                                </Link>
                                            </TableCell>

                                            {/* PRICE */}
                                            <TableCell>
                                                ₱{product.price.toLocaleString()}
                                            </TableCell>

                                            {/* STOCK ⭐ NEW */}
                                            <TableCell>
                                                <span className={
                                                    product.stock <= 5
                                                        ? "text-red-500 font-bold"
                                                        : "text-green-600"
                                                }>
                                                    {product.stock}
                                                </span>
                                            </TableCell>

                                            {/* DESCRIPTION */}
                                            <TableCell className="max-w-md truncate">
                                                {product.description || '-'}
                                            </TableCell>

                                            {/* ACTIONS */}
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">

                                                    <Link href={productRoutes.edit(product.id).url}>
                                                        <Button size="sm" variant="ghost">
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                    </Link>

                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleDelete(product)}
                                                        disabled={processing}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>

                                                </div>
                                            </TableCell>

                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>

                    </CardContent>
                </Card>

                {/* DELETE DIALOG */}
                <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Delete Product</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to delete "{selectedProduct?.name}"?
                                This action cannot be undone.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter>
                            <AlertDialogCancel disabled={processing}>
                                Cancel
                            </AlertDialogCancel>

                            <AlertDialogAction
                                onClick={confirmDelete}
                                className="bg-destructive text-white hover:bg-red-600"
                                disabled={processing}
                            >
                                {processing ? 'Deleting...' : 'Delete'}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

            </div>
        </AppLayout>
    );
}