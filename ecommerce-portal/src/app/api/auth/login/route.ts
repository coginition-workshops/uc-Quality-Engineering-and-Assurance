import { NextRequest, NextResponse } from "next/server";

const usersStore: Map<string, { name: string; email: string; password: string }> = new Map();

usersStore.set("demo@shophub.com", {
  name: "Demo User",
  email: "demo@shophub.com",
  password: "password123",
});

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 }
    );
  }

  const user = usersStore.get(email);

  if (!user || user.password !== password) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    message: "Login successful",
    user: { name: user.name, email: user.email },
  });
}
