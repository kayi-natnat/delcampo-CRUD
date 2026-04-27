<?php

namespace App\Http\Controllers;

use App\Models\OrderItem;
use Inertia\Inertia;

class OrderItemController extends Controller
{
    /**
     * Display all order items
     */
    public function index()
    {
        $items = OrderItem::with(['product', 'order'])
            ->latest()
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'order_id' => $item->order_id,
                    'product_name' => $item->product->name ?? 'N/A',
                    'quantity' => $item->quantity,
                    'price' => $item->price,
                    'subtotal' => $item->subtotal,
                    'created_at' => $item->created_at->format('Y-m-d H:i'),
                ];
            });

        return Inertia::render('OrderItems/Index', [
            'items' => $items,
        ]);
    }

    /**
     * Display a single order item
     */
    public function show(OrderItem $orderItem)
    {
        return Inertia::render('OrderItems/Show', [
            'item' => [
                'id' => $orderItem->id,
                'order_id' => $orderItem->order_id,
                'product_name' => $orderItem->product->name ?? 'N/A',
                'quantity' => $orderItem->quantity,
                'price' => $orderItem->price,
                'subtotal' => $orderItem->subtotal,
                'created_at' => $orderItem->created_at->format('Y-m-d H:i'),
            ],
        ]);
    }
}