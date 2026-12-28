"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type FieldErrors } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { siteContentSchema, type SiteContent } from "@/lib/content/schema";
import { cn } from "@/lib/utils";
import { AboutTab } from "./tabs/about-tab";
import { ContactTab } from "./tabs/contact-tab";
import { FaqTab } from "./tabs/faq-tab";
import { HeroTab } from "./tabs/hero-tab";
import { PortfolioTab } from "./tabs/portfolio-tab";
import { ServicesTab } from "./tabs/services-tab";
import { TestimonialsTab } from "./tabs/testimonials-tab";

const tabs: {
  key: keyof SiteContent;
  label: string;
  Content: React.ComponentType;
}[] = [
  { key: "hero", label: "Hero", Content: HeroTab },
  { key: "about", label: "About", Content: AboutTab },
  { key: "portfolio", label: "Portfolio", Content: PortfolioTab },
  { key: "services", label: "Services", Content: ServicesTab },
  { key: "testimonials", label: "Testimonials", Content: TestimonialsTab },
  { key: "contact", label: "Contact", Content: ContactTab },
  { key: "faq", label: "FAQ", Content: FaqTab },
];

export default function AdminForm({ content }: { content: SiteContent }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("hero");
  const form = useForm<SiteContent>({
    resolver: zodResolver(siteContentSchema),
    defaultValues: content,
  });
  const { isDirty, isSubmitting, errors } = form.formState;

  useEffect(() => {
    if (!isDirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty]);

  const save = async (data: SiteContent) => {
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        toast.error(result?.message ?? "Could not save. Try again.");
        return;
      }
      // Keep the current values, in case something was typed during the save.
      form.reset(data, { keepValues: true });
      toast.success("Saved. The site is updated.");
    } catch {
      toast.error("Could not reach the server. Nothing was saved.");
    }
  };

  const showFirstError = (invalid: FieldErrors<SiteContent>) => {
    const tab = tabs.find(({ key }) => invalid[key]);
    if (tab) setActiveTab(tab.key);
    toast.error("Not saved. Fix the fields marked in red.");
  };

  const logout = async () => {
    if (isDirty && !window.confirm("Log out and lose unsaved changes?")) return;
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(save, showFirstError)} noValidate>
        <header className="sticky top-0 z-40 border-b border-brand-secondary/20 bg-background">
          <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-3">
            <h1 className="mr-auto text-2xl font-extrabold uppercase">
              <span className="gradient-text10">Jahid</span> Admin
            </h1>
            {isDirty && (
              <span className="hidden text-sm text-white/60 sm:inline">
                Unsaved changes
              </span>
            )}
            <Button type="button" variant="ghost" size="sm" asChild>
              <a href="/" target="_blank" rel="noopener noreferrer">
                View site
              </a>
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={logout}>
              Log out
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={!isDirty || isSubmitting}
              className="primary-button-gradient"
            >
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-4 py-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-brand-secondary/10">
              {tabs.map(({ key, label }) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className={cn(
                    "h-9 px-3 data-[state=active]:bg-brand-secondary data-[state=active]:text-white",
                    errors[key] && "text-red-400"
                  )}
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {tabs.map(({ key, Content }) => (
              // Stays mounted, so switching tabs does not cancel an upload.
              <TabsContent
                key={key}
                value={key}
                forceMount
                className="space-y-6 py-6 data-[state=inactive]:hidden"
              >
                <Content />
              </TabsContent>
            ))}
          </Tabs>
        </main>
      </form>
    </FormProvider>
  );
}
