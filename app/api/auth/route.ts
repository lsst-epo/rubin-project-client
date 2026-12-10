import { NextRequest, NextResponse } from "next/server";
import { authenticate, fetchUser } from "@/lib/api/auth";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.replace(/^JWT\s+/i, "");

  if (!token) {
    return NextResponse.json(
      { authenticated: false, message: "Missing authorization token" },
      { status: 401 }
    );
  }

  const data = await fetchUser(token);
  return NextResponse.json({
    authenticated: Boolean(data?.viewer),
    viewer: data?.viewer ?? null,
  });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    if (!body.email || !body.password) {
      return NextResponse.json(
        { authenticated: false, message: "Email and password are required" },
        { status: 400 }
      );
    }

    const data = await authenticate({
      email: body.email,
      password: body.password,
    });

    if (!data?.authenticate?.jwt) {
      return NextResponse.json(
        { authenticated: false, message: "Invalid credentials" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      authenticated: true,
      ...data.authenticate,
    });
  } catch {
    return NextResponse.json(
      { authenticated: false, message: "Invalid request payload" },
      { status: 400 }
    );
  }
}
