<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Laravel\Fortify\Features;

use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\OrderItemController;

/*
|--------------------------------------------------------------------------
| PUBLIC ROUTES
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    if (Auth::check()) {
        return redirect()->route('dashboard');
    }

    return Inertia::render('Welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');


/*
|--------------------------------------------------------------------------
| AUTH ROUTES
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'verified'])->group(function () {

    // DASHBOARD
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    // PRODUCTS
    Route::resource('products', ProductController::class);

    Route::get('/products/{product}/stock', [ProductController::class, 'editStock'])
        ->name('products.stock.edit');

    Route::put('/products/{product}/stock', [ProductController::class, 'updateStock'])
        ->name('products.stock.update');

    // ORDERS
    Route::resource('orders', OrderController::class);

    // ✅ PDF INVOICE ROUTE (IMPORTANT FIX)
    Route::get('/orders/{order}/invoice', [OrderController::class, 'downloadInvoice'])
        ->name('orders.invoice');

    // ORDER ITEMS
    Route::resource('order-items', OrderItemController::class)
        ->only(['index', 'show']);
});


/*
|--------------------------------------------------------------------------
| SETTINGS
|--------------------------------------------------------------------------
*/
require __DIR__ . '/settings.php';