import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/products-data";

interface CartEntry {
  productId: string;
  quantity: number;
}

const cartStore: Map<string, CartEntry[]> = new Map();

export async function GET(request: NextRequest) {
  const userId = request.headers.get("x-user-id") || "anonymous";
  const cart = cartStore.get(userId) || [];

  const items = cart
    .map((entry) => {
      const product = products.find((p) => p.id === entry.productId);
      return product ? { product, quantity: entry.quantity } : null;
    })
    .filter(Boolean);

  const total = items.reduce(
    (sum, item) =>
      sum + (item ? item.product.price * item.quantity : 0),
    0
  );

  return NextResponse.json({ items, total });
}

export async function POST(request: NextRequest) {
  const userId = request.headers.get("x-user-id") || "anonymous";
  const { productId, quantity } = await request.json();

  const product = products.find((p) => p.id === productId);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const cart = cartStore.get(userId) || [];
  const existing = cart.find((item) => item.productId === productId);

  if (existing) {
    existing.quantity += quantity || 1;
  } else {
    cart.push({ productId, quantity: quantity || 1 });
  }

  cartStore.set(userId, cart);

  return NextResponse.json({ message: "Item added to cart", cart });
}

export async function DELETE(request: NextRequest) {
  const userId = request.headers.get("x-user-id") || "anonymous";
  const { productId } = await request.json();

  const cart = cartStore.get(userId) || [];
  const updated = cart.filter((item) => item.productId !== productId);
  cartStore.set(userId, updated);

  return NextResponse.json({ message: "Item removed from cart", cart: updated });
}
