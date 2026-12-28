import MainLayout from "@/layouts/main-layouts";

export default function NotFound() {
  return (
    <MainLayout>
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-5xl font-extrabold">404</h1>
        <p>This page could not be found.</p>
      </main>
    </MainLayout>
  );
}
