import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/lib/models/Admin";
import { createSessionToken, SESSION_MAX_AGE } from "@/lib/jwt";
import { SESSION_COOKIE } from "@/lib/constants";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Ingresa tu correo y contraseña." },
        { status: 400 }
      );
    }

    await connectDB();
    const admin = await Admin.findOne({
      email: String(email).toLowerCase().trim(),
    });

    const ok = admin && (await bcrypt.compare(password, admin.passwordHash));
    if (!ok) {
      return NextResponse.json(
        { error: "Correo o contraseña incorrectos." },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      adminId: String(admin._id),
      email: admin.email,
      name: admin.name,
    });

    const store = await cookies();
    store.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });

    return NextResponse.json({ ok: true, name: admin.name });
  } catch (err) {
    console.error("Error en login:", err);
    return NextResponse.json(
      { error: "Ocurrió un error. Intenta de nuevo." },
      { status: 500 }
    );
  }
}
