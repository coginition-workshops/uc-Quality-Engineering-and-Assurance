import { NextRequest, NextResponse } from "next/server";

const usersStore: Map<string, { name: string; email: string; password: string }> = new Map();

export async function POST(request: NextRequest) {
  const { name, email, password } = await request.json();

  if (!name || !email || !password) {
    return NextResponse.json(
      { error: "Name, email, and password are required" },
      { status: 400 }
    );
  }

  if (password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters" },
      { status: 400 }
    );
  }

  if (usersStore.has(email)) {
    return NextResponse.json(
      { error: "Email already registered" },
      { status: 409 }
    );
  }

  usersStore.set(email, { name, email, password });

  return NextResponse.json(
    { message: "Registration successful", user: { name, email } },
    { status: 201 }
  );
}
