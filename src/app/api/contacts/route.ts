import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { contacts } from "@/lib/db/schema";
import { desc } from "drizzle-orm";

export const GET = auth(async function GET(req) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const allContacts = await db.query.contacts.findMany({
    with: {
      company: true,
      deals: true,
    },
    orderBy: [desc(contacts.createdAt)],
  });

  return NextResponse.json(allContacts);
});

export const POST = auth(async function POST(req) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, title, companyId } = body;

    if (!firstName || !lastName) {
      return NextResponse.json(
        { error: "First name and last name are required" },
        { status: 400 }
      );
    }

    const [newContact] = await db
      .insert(contacts)
      .values({
        firstName,
        lastName,
        email: email || null,
        phone: phone || null,
        title: title || null,
        companyId: companyId || null,
      })
      .returning();

    return NextResponse.json(newContact);
  } catch (error) {
    console.error("Create contact error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
});
