import { NextResponse } from "next/server";
import { getProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

// Sirve la imagen (data URL) del proyecto i del portafolio como archivo.
// La URL lleva ?v=<hash del contenido>, así que se puede cachear sin límite.
export async function GET(_req: Request, ctx: { params: Promise<{ i: string }> }) {
  const { i } = await ctx.params;
  const idx = Number(i);
  const img = Number.isInteger(idx) && idx >= 0 ? getProjects()[idx]?.img : undefined;
  const m = img?.match(/^data:(image\/(?:png|jpeg|webp|gif));base64,(.+)$/);
  if (!m) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(Buffer.from(m[2], "base64"), {
    headers: {
      "Content-Type": m[1],
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
