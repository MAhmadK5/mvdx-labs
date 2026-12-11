import { NextRequest, NextResponse } from "next/server";
import dbConnect from "../../../lib/mongodb";
import Lead from "../../../models/Lead";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const newLead = await Lead.create(body);
    return NextResponse.json({ success: true, data: newLead }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save lead";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function GET() {
  try {
    await dbConnect();
    const leads = await Lead.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: leads }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch leads";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}