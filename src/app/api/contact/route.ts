import { NextResponse } from "next/server";
import { connectDB } from "../config/db";
import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
});

const Contact = mongoose.models.Contact || mongoose.model("Contact", ContactSchema);

export async function POST(request: Request) {
  await connectDB();
  const data = await request.json();
  const savedMessage = await Contact.create(data);
  return NextResponse.json(savedMessage, { status: 201 });
}
