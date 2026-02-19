"use client";

import { CartItem } from "@/lib/types";
import { useCart } from "@/context/CartContext";

export default function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div
      className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200"
      data-testid={`cart-item-${item.product.id}`}
    >
      <img
        src={item.product.image}
        alt={item.product.name}
        className="w-20 h-20 object-cover rounded-lg"
      />
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
        <p className="text-sm text-gray-500">{item.product.category}</p>
        <p className="font-bold text-primary-600">
          ${item.product.price.toFixed(2)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          data-testid={`decrease-qty-${item.product.id}`}
        >
          -
        </button>
        <span className="w-8 text-center font-medium" data-testid={`qty-${item.product.id}`}>
          {item.quantity}
        </span>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          data-testid={`increase-qty-${item.product.id}`}
        >
          +
        </button>
      </div>
      <div className="text-right">
        <p className="font-bold text-gray-900">
          ${(item.product.price * item.quantity).toFixed(2)}
        </p>
        <button
          onClick={() => removeFromCart(item.product.id)}
          className="text-red-500 text-sm hover:text-red-700 transition-colors mt-1"
          data-testid={`remove-item-${item.product.id}`}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
