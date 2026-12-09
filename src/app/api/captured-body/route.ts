import { NextRequest } from "next/server";
import { readCapturedPageBody } from "@/data/pages";
import { capturedHtml } from "@/lib/captured-html";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug") || "";
  try {
    const stored = await readCapturedPageBody(slug);
    if (stored === undefined) return new Response(null, { status: 404 });
    const body = capturedHtml(
      stored.replace("\u0000", "").replace("\uFEFF", "").replace("\u200B", "").replace("\u2060", ""),
    );
    return new Response(body, {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
