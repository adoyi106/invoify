export const runtime = "nodejs";
export const maxDuration = 60;

import { NextRequest } from "next/server";

// Services
import { generateImageService } from "@/services/invoice/server/generateImageService";

export async function POST(req: NextRequest) {
    const result = await generateImageService(req);
    return result;
}
