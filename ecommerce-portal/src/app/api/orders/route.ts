import { NextRequest, NextResponse } from "next/server";
import { Order } from "@/lib/types";

const ordersStore: Order[] = [];

export async function GET() {
  return NextResponse.json({ orders: ordersStore });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const order: Order = {
    id: `ORD-${Date.now()}`,
    items: body.items || [],
    total: body.total || 0,
    status: "pending",
    createdAt: new Date().toISOString(),
    shippingAddress: body.shippingAddress || {},
  };

  ordersStore.push(order);

  return NextResponse.json({ message: "Order created", order }, { status: 201 });
}
