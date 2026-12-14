import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

function extractSecret(request: NextRequest, bodySecret?: unknown): string {
  const headerSecret = request.headers.get("x-revalidate-secret");
  if (headerSecret) return headerSecret;

  const authHeader = request.headers.get("authorization");
  if (authHeader?.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }

  const querySecret = request.nextUrl.searchParams.get("secret");
  if (querySecret) return querySecret;

  if (typeof bodySecret === "string") return bodySecret;

  return "";
}

async function handleRevalidate(request: NextRequest) {
  let body: { secret?: unknown; path?: unknown; tag?: unknown } = {};
  if (request.method === "POST") {
    try {
      body = (await request.json()) as {
        secret?: unknown;
        path?: unknown;
        tag?: unknown;
      };
    } catch {
      body = {};
    }
  }

  const expectedSecret = process.env.REVALIDATE_SECRET;
  const providedSecret = extractSecret(request, body.secret);

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json(
      { revalidated: false, message: "Invalid or missing REVALIDATE_SECRET." },
      {
        status: 401,
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  }

  const tagParam =
    typeof body.tag === "string"
      ? body.tag
      : request.nextUrl.searchParams.get("tag");
  const pathParam =
    typeof body.path === "string"
      ? body.path
      : request.nextUrl.searchParams.get("path");

  if (tagParam) {
    revalidateTag(tagParam);
  }
  revalidateTag("cms");
  revalidateTag("cms-pages");

  if (pathParam && pathParam.startsWith("/")) {
    revalidatePath(pathParam);
  } else {
    revalidatePath("/[lang]", "layout");
    revalidatePath("/en", "layout");
    revalidatePath("/ar", "layout");
    revalidatePath("/en");
    revalidatePath("/ar");
    revalidatePath("/en/about");
    revalidatePath("/ar/about");
    revalidatePath("/en/services");
    revalidatePath("/ar/services");
    revalidatePath("/en/accreditations");
    revalidatePath("/ar/accreditations");
    revalidatePath("/en/contact");
    revalidatePath("/ar/contact");
    revalidatePath("/sitemap.xml");
  }

  return NextResponse.json(
    {
      revalidated: true,
      tag: tagParam || "cms",
      path: pathParam || "all",
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

export async function POST(request: NextRequest) {
  return handleRevalidate(request);
}

export async function GET(request: NextRequest) {
  return handleRevalidate(request);
}
