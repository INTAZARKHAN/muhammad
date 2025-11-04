import { NextResponse } from "next/server";

export async function GET() {
  const dashboardStats = {
    totalEmployees: 1200,
    activeProjects: 45,
    totalClients: 300,
    revenue: "$12.5M",
  };

  return NextResponse.json(dashboardStats);
}
