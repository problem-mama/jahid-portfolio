import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/login-form";
import { isAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <LoginForm />
    </main>
  );
}
