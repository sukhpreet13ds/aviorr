import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const USERS_FILE = path.join(process.cwd(), "php-backend", "data", "users.json");

async function readUsers() {
  try {
    const raw = await fs.readFile(USERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeUsers(users) {
  await fs.mkdir(path.dirname(USERS_FILE), { recursive: true });
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

export async function POST(req) {
  const body = await req.json();
  const action = body.action;

  if (action === "register") {
    const users = await readUsers();
    const email = String(body.email || "").trim().toLowerCase();
    if (!email || !body.password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }
    if (users.some((u) => u.email.toLowerCase() === email)) {
      return NextResponse.json(
        { error: "Email is already registered" },
        { status: 409 }
      );
    }
    const newUser = {
      id: `CUST-${Math.floor(100 + Math.random() * 899)}`,
      firstName: body.firstName || "",
      lastName: body.lastName || "",
      email,
      countryCode: body.countryCode || "+971",
      phone: body.phone || "",
      country: body.country || "United Arab Emirates",
      city: body.city || "",
      zipCode: body.zipCode || "",
      fullAddress: body.fullAddress || "",
      password: body.password,
      ordersCount: 0,
      totalSpent: 0,
    };
    users.push(newUser);
    await writeUsers(users);
    const { password, ...safeUser } = newUser;
    return NextResponse.json({ user: safeUser }, { status: 201 });
  }

  if (action === "login") {
    const users = await readUsers();
    const email = String(body.email || "").trim().toLowerCase();
    const found = users.find(
      (u) => u.email.toLowerCase() === email && u.password === body.password
    );
    if (!found) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }
    const { password, ...safeUser } = found;
    return NextResponse.json({ user: safeUser });
  }

  if (action === "admin_login") {
    const validEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "aviorr@gmail.com";
    const envPass = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
    const validPassword =
      envPass && envPass.includes("$") ? envPass : "aviorr$1234";
    if (body.email === validEmail && body.password === validPassword) {
      return NextResponse.json({ admin: { email: validEmail, role: "admin" } });
    }
    return NextResponse.json(
      { error: "Invalid admin email or password" },
      { status: 401 }
    );
  }

  return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
}

export async function GET() {
  const users = await readUsers();
  const safe = users.map(({ password, ...rest }) => rest);
  return NextResponse.json({ customers: safe });
}
