<!DOCTYPE html>
<html>
<head>
    <title>Invoice</title>

    <style>
        body { font-family: Arial, sans-serif; font-size: 14px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; }
        th { background: #f5f5f5; }
    </style>
</head>

<body>

<h2>Invoice #{{ $order->id }}</h2>

<p><strong>Customer:</strong> {{ $order->user->name }}</p>
<p><strong>Status:</strong> {{ $order->status }}</p>
<p><strong>Date:</strong> {{ $order->created_at }}</p>

<table>
    <thead>
        <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Subtotal</th>
        </tr>
    </thead>

    <tbody>
        @foreach($order->items as $item)
            <tr>
                <td>{{ $item->product->name }}</td>
                <td>{{ $item->quantity }}</td>
                <td>₱{{ number_format($item->price) }}</td>
                <td>₱{{ number_format($item->subtotal) }}</td>
            </tr>
        @endforeach
    </tbody>
</table>

<h3>Total: ₱{{ number_format($order->total_amount) }}</h3>

</body>
</html>