import { NextResponse } from "next/server";

export async function GET() {
  const aboutInfo = {
    companyName: "Intazar Khan Enterprises",
    mission: "Empowering global industries with innovative technology solutions.",
    vision: "To be a leader in sustainable and smart business development worldwide.",
    founded: 2020,
  };

  return NextResponse.json(aboutInfo);
}
