import { NextResponse } from "next/server";
import { connectDB } from "../config/db";
import mongoose from "mongoose";

const CareerSchema = new mongoose.Schema({
  title: String,
  department: String,
  location: String,
  description: String,
});

const Career = mongoose.models.Career || mongoose.model("Career", CareerSchema);

export async function GET() {
  await connectDB();
  const careers = await Career.find();
  return NextResponse.json(careers);
}

export async function POST(request: Request) {
  await connectDB();
  const data = await request.json();
  const newCareer = await Career.create(data);
  return NextResponse.json(newCareer, { status: 201 });
}
