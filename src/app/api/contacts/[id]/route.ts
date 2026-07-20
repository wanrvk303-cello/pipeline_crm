import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { contacts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const GET = auth(async function GET(req, { params }) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const contact = await db.query.contacts.findFirst({
    where: eq(contacts.id, id),
    with: {
      company: true,
      deals: true,
    },
  });

  if (!contact) {
    return NextResponse.json({ error: "Contact not found" }, { status: 404 });
  }

  return NextResponse.json(contact);
});

export const PUT = auth(async function PUT(req, { params }) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const contact = await db.query.contacts.findFirst({
    where: eq(contacts.id, id),
  });

  if (!contact) {
    return NextResponse.json({ error: "Contact not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, title, companyId } = body;

    const [updatedContact] = await db
      .update(contacts)
      .set({
        ...(firstName !== undefined && { firstName }),
        ...(lastName !== undefined && { lastName }),
        ...(email !== undefined && { email: email || null }),
        ...(phone !== undefined && { phone: phone || null }),
        ...(title !== undefined && { title: title || null }),
        ...(companyId !== undefined && { companyId: companyId || null }),
        updatedAt: new Date(),
      })
      .where(eq(contacts.id, id))
      .returning();

    return NextResponse.json(updatedContact);
  } catch (error) {
    console.error("Update contact error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
});

export const DELETE = auth(async function DELETE(req, { params }) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await db.delete(contacts).where(eq(contacts.id, id));

  return NextResponse.json({ success: true });
});
