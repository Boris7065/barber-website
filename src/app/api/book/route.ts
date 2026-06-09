import { NextResponse } from "next/server";
import { db } from "@/db";
import { bookings } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, service, barber, date, time, notes } = body;

    if (!name || !phone || !email || !service || !date || !time) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await db.insert(bookings).values({
      name: String(name),
      phone: String(phone),
      email: String(email),
      service: String(service),
      barber: String(barber || "Any Available"),
      date: String(date),
      time: String(time),
      notes: notes ? String(notes) : null,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}
