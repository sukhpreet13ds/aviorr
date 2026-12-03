import { NextResponse } from "next/server";
import { readDataJson, writeDataJson } from "@/lib/storage";
import { sendOtpEmail } from "@/lib/brevo";

const OTP_FILE = "otp_codes.json";

async function readUsers() {
  const parsed = await readDataJson("users.json", []);
  return Array.isArray(parsed) ? parsed : [];
}

async function writeUsers(users) {
  await writeDataJson("users.json", users);
}

async function readOtps() {
  const parsed = await readDataJson(OTP_FILE, []);
  return Array.isArray(parsed) ? parsed : [];
}

async function writeOtps(otps) {
  await writeDataJson(OTP_FILE, otps);
}

function generate6DigitCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function POST(req) {
  try {
    const body = await req.json();
    const action = body.action;

    if (action === "send_register_otp") {
      const users = await readUsers();
      const email = String(body.email || "").trim().toLowerCase();
      if (!email || !body.password) {
        return NextResponse.json(
          { error: "Email and password are required" },
          { status: 400 }
        );
      }
      if (users.some((u) => (u.email || "").toLowerCase() === email)) {
        return NextResponse.json(
          { error: "Email is already registered" },
          { status: 409 }
        );
      }

      const code = generate6DigitCode();
      const otps = (await readOtps()).filter(
        (o) => !(o.email === email && o.purpose === "register")
      );
      otps.push({
        email,
        purpose: "register",
        code,
        expiresAt: Date.now() + 10 * 60 * 1000,
        userData: {
          firstName: body.firstName || "",
          lastName: body.lastName || "",
          email,
          countryCode: body.countryCode || "+971",
          phone: body.phone || "",
          country: body.country || "",
          city: body.city || "",
          zipCode: body.zipCode || "",
          fullAddress: body.fullAddress || "",
          password: body.password,
        },
      });
      await writeOtps(otps);

      await sendOtpEmail({
        email,
        name: `${body.firstName || ""} ${body.lastName || ""}`.trim() || "Customer",
        code,
        purpose: "register",
      });

      return NextResponse.json({
        ok: true,
        message: `6-digit verification code sent to ${email}.`,
      });
    }

    if (action === "verify_register_otp") {
      const email = String(body.email || "").trim().toLowerCase();
      const code = String(body.code || "").trim();
      const otps = await readOtps();
      const match = otps.find(
        (o) => o.email === email && o.purpose === "register" && o.code === code
      );

      if (!match) {
        return NextResponse.json(
          { error: "Invalid verification code. Please check your email and try again." },
          { status: 400 }
        );
      }
      if (Date.now() > Number(match.expiresAt || 0)) {
        return NextResponse.json(
          { error: "Verification code expired. Please request a new code." },
          { status: 400 }
        );
      }

      const users = await readUsers();
      if (users.some((u) => (u.email || "").toLowerCase() === email)) {
        return NextResponse.json(
          { error: "Email is already registered" },
          { status: 409 }
        );
      }

      const newUser = {
        id: `CUST-${Math.floor(100 + Math.random() * 899)}`,
        ...match.userData,
        verified: true,
        paymentStatus: "Registered",
        ordersCount: 0,
        totalSpent: 0,
      };
      users.push(newUser);
      await writeUsers(users);
      await writeOtps(
        otps.filter((o) => !(o.email === email && o.purpose === "register"))
      );

      const { password, ...safeUser } = newUser;
      return NextResponse.json({ user: safeUser }, { status: 201 });
    }

    if (action === "send_reset_otp") {
      const email = String(body.email || "").trim().toLowerCase();
      if (!email) {
        return NextResponse.json({ error: "Email is required" }, { status: 400 });
      }
      const users = await readUsers();
      const found = users.find((u) => (u.email || "").toLowerCase() === email);
      if (!found) {
        return NextResponse.json(
          { error: "No account found with this email address." },
          { status: 404 }
        );
      }

      const code = generate6DigitCode();
      const otps = (await readOtps()).filter(
        (o) => !(o.email === email && o.purpose === "reset")
      );
      otps.push({
        email,
        purpose: "reset",
        code,
        expiresAt: Date.now() + 10 * 60 * 1000,
      });
      await writeOtps(otps);

      await sendOtpEmail({
        email,
        name: `${found.firstName || ""} ${found.lastName || ""}`.trim() || "Customer",
        code,
        purpose: "reset",
      });

      return NextResponse.json({
        ok: true,
        message: `6-digit verification code sent to ${email}.`,
      });
    }

    if (action === "verify_reset_otp") {
      const email = String(body.email || "").trim().toLowerCase();
      const code = String(body.code || "").trim();
      const otps = await readOtps();
      const match = otps.find(
        (o) => o.email === email && o.purpose === "reset" && o.code === code
      );
      if (!match) {
        return NextResponse.json(
          { error: "Invalid verification code." },
          { status: 400 }
        );
      }
      if (Date.now() > Number(match.expiresAt || 0)) {
        return NextResponse.json(
          { error: "Verification code expired. Please request a new one." },
          { status: 400 }
        );
      }
      return NextResponse.json({ ok: true });
    }

    if (action === "reset_password") {
      const email = String(body.email || "").trim().toLowerCase();
      const code = String(body.code || "").trim();
      const newPassword = String(body.newPassword || "");
      if (!email || !code || !newPassword) {
        return NextResponse.json(
          { error: "Email, verification code, and new password are required." },
          { status: 400 }
        );
      }

      const otps = await readOtps();
      const match = otps.find(
        (o) => o.email === email && o.purpose === "reset" && o.code === code
      );
      if (!match || Date.now() > Number(match.expiresAt || 0)) {
        return NextResponse.json(
          { error: "Verification code is invalid or expired." },
          { status: 400 }
        );
      }

      const users = await readUsers();
      let updated = false;
      const nextUsers = users.map((u) => {
        if ((u.email || "").toLowerCase() === email) {
          updated = true;
          return { ...u, password: newPassword };
        }
        return u;
      });
      if (!updated) {
        return NextResponse.json({ error: "Account not found." }, { status: 404 });
      }
      await writeUsers(nextUsers);
      await writeOtps(
        otps.filter((o) => !(o.email === email && o.purpose === "reset"))
      );
      return NextResponse.json({ ok: true, message: "Password updated successfully." });
    }

    if (action === "register") {
      const users = await readUsers();
      const email = String(body.email || "").trim().toLowerCase();
      if (!email || !body.password) {
        return NextResponse.json(
          { error: "Email and password are required" },
          { status: 400 }
        );
      }
      if (users.some((u) => (u.email || "").toLowerCase() === email)) {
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
        country: body.country || "",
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
        (u) => (u.email || "").toLowerCase() === email && u.password === body.password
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
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Authentication request failed" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const users = await readUsers();
  const safe = users.map(({ password, ...rest }) => rest);
  return NextResponse.json({ customers: safe });
}
