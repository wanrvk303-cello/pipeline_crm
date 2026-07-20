import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { deals } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const GET = auth(async function GET(req, { params }) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const deal = await db.query.deals.findFirst({
    where: eq(deals.id, id),
    with: {
      contact: {
        with: { company: true },
      },
      owner: true,
    },
  });

  if (!deal) {
    return NextResponse.json({ error: "Deal not found" }, { status: 404 });
  }

  // Check access: manager or owner
  if (
    session.user.role !== "manager" &&
    deal.ownerId !== session.user.id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json(deal);
});

export const PUT = auth(async function PUT(req, { params }) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const deal = await db.query.deals.findFirst({
    where: eq(deals.id, id),
  });

  if (!deal) {
    return NextResponse.json({ error: "Deal not found" }, { status: 404 });
  }

  if (
    session.user.role !== "manager" &&
    deal.ownerId !== session.user.id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { name, value, stage, contactId, expectedCloseDate, notes } = body;

    const [updatedDeal] = await db
      .update(deals)
      .set({
        ...(name !== undefined && { name }),
        ...(value !== undefined && { value: value.toString() }),
        ...(stage !== undefined && { stage }),
        ...(contactId !== undefined && { contactId: contactId || null }),
        ...(expectedCloseDate !== undefined && {
          expectedCloseDate: expectedCloseDate || null,
        }),
        ...(notes !== undefined && { notes: notes || null }),
        updatedAt: new Date(),
      })
      .where(eq(deals.id, id))
      .returning();

    return NextResponse.json(updatedDeal);
  } catch (error) {
    console.error("Update deal error:", error);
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
  const deal = await db.query.deals.findFirst({
    where: eq(deals.id, id),
  });

  if (!deal) {
    return NextResponse.json({ error: "Deal not found" }, { status: 404 });
  }

  if (
    session.user.role !== "manager" &&
    deal.ownerId !== session.user.id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await db.delete(deals).where(eq(deals.id, id));

  return NextResponse.json({ success: true });
});
