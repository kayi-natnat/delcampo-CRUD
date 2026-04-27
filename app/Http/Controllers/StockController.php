<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StockController extends Controller
{
    public function index()
    {
        $products = Product::latest()->get();

        return Inertia::render('Stock/Index', [
            'products' => $products,
        ]);
    }

    public function edit(Product $product)
    {
        return Inertia::render('Stock/Edit', [
            'product' => $product,
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'stock' => 'required|integer|min:0',
        ]);

        $product->update([
            'stock' => $validated['stock'],
        ]);

        return redirect()
            ->route('stock.index')
            ->with('message', 'Stock updated successfully.');
    }
}