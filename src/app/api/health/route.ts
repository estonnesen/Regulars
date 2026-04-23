import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [users, restaurants, tiers, checkIns] = await Promise.all([
    db.user.count(),
    db.restaurant.count(),
    db.tier.count(),
    db.checkIn.count(),
  ]);

  return NextResponse.json({ users, restaurants, tiers, checkIns });
}
