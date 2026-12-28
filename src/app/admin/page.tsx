import { redirect } from "next/navigation";
import AdminForm from "@/components/admin/admin-form";
import { isAdmin } from "@/lib/admin-auth";
import type { SiteContent } from "@/lib/content/schema";
import { getContentForEdit } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  let content: SiteContent;
  try {
    content = await getContentForEdit();
  } catch (error) {
    console.error("Could not load content for admin:", error);
    return (
      <main className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold uppercase">Cannot load content</h1>
        <p className="mt-4 text-white/70">
          The database is not reachable, so editing is off to protect your saved
          content. Check MONGODB_URI and the server logs, then reload this page.
        </p>
      </main>
    );
  }

  return <AdminForm content={content} />;
}
