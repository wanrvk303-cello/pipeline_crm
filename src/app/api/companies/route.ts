import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { companies } from "@/lib/db/schema";
import { asc } from "drizzle-orm";

export const GET = auth(async function GET(req) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const allCompanies = await db.query.companies.findMany({
    orderBy: [asc(companies.name)],
  });

  return NextResponse.json(allCompanies);
});

export const POST = auth(async function POST(req) {
  const session = req.auth;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { name, industry, website, phone, address } = body;

    if (!name) {
      return NextResponse.json(
        { error: "Company name is required" },
        { status: 400 }
      );
    }

    const [newCompany] = await db
      .insert(companies)
      .values({
        name,
        industry: industry || null,
        website: website || null,
        phone: phone || null,
        address: address || null,
      })
      .returning();

    return NextResponse.json(newCompany);
  } catch (error) {
    console.error("Create company error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
});
