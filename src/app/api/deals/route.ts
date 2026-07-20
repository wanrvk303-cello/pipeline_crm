import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { deals } from "@/lib/db/schema";
import { desc } from "drizzle-orm";

export const GET = auth(async function GET(req) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const allDeals = await db.query.deals.findMany({
    with: {
      contact: {
        with: { company: true },
      },
      owner: true,
    },
    orderBy: [desc(deals.createdAt)],
  });

  // Role-based filtering
  const filteredDeals =
    session.user.role === "manager"
      ? allDeals
      : allDeals.filter((d) => d.ownerId === session.user.id);

  return NextResponse.json(filteredDeals);
});

export const POST = auth(async function POST(req) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { name, value, stage, contactId, expectedCloseDate, notes } = body;

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const [newDeal] = await db
      .insert(deals)
      .values({
        name,
        value: value?.toString() || "0",
        stage: stage || "lead",
        contactId: contactId || null,
        ownerId: session.user.id,
        expectedCloseDate: expectedCloseDate || null,
        notes: notes || null,
      })
      .returning();

    return NextResponse.json(newDeal);
  } catch (error) {
    console.error("Create deal error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
});
