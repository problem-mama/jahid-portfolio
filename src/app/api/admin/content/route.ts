import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { siteContentSchema } from "@/lib/content/schema";
import { saveSiteContent } from "@/lib/content/store";

export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json(
      { message: "Session expired. Log in again." },
      { status: 401 }
    );
  }

  const parsed = siteContentSchema.safeParse(
    await request.json().catch(() => null)
  );
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json(
      { message: `${issue.path.join(".")}: ${issue.message}` },
      { status: 400 }
    );
  }

  try {
    await saveSiteContent(parsed.data);
    return NextResponse.json({ message: "Saved" });
  } catch (error) {
    console.error("Could not save site content:", error);
    return NextResponse.json(
      { message: "Could not reach the database. Nothing was saved." },
      { status: 500 }
    );
  }
}
