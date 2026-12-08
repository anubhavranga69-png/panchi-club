import { NextRequest, NextResponse } from "next/server";
import { AiTripRequest } from "@/types/travel";
import { generateCustomAiItinerary } from "@/lib/ai-planner";

export async function POST(req: NextRequest) {
  try {
    const body: AiTripRequest = await req.json();

    // Generate intelligent personalized itinerary
    const itinerary = generateCustomAiItinerary(body);

    return NextResponse.json({
      success: true,
      itinerary
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to generate AI itinerary";
    return NextResponse.json(
      {
        success: false,
        error: message
      },
      { status: 500 }
    );
  }
}
