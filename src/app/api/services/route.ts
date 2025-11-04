import { NextResponse } from "next/server";

export async function GET() {
  const services = [
    { id: "1", name: "IT Consulting", description: "Strategic technology guidance for businesses." },
    { id: "2", name: "Cloud Solutions", description: "Cloud architecture, migration, and support." },
    { id: "3", name: "Product Development", description: "End-to-end software development services." },
  ];

  return NextResponse.json(services);
}
