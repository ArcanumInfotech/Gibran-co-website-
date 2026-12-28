import { NextResponse } from "next/server";
import { getRestaurantProducts } from "@/lib/rms-menu";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const res = await getRestaurantProducts({ signature: true, limit: 100 });
    return NextResponse.json(
      {
        success: true,
        data: Array.isArray(res.data) ? res.data : [],
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
        },
      }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load signature dishes";
    console.error("API /api/signature-dishes error:", message);
    return NextResponse.json({ success: false, data: [], error: message }, { status: 500 });
  }
}
