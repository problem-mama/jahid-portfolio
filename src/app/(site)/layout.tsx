import Script from "next/script";
import MainLayout from "@/layouts/main-layouts";

const siteUrl = "https://jahidvisuals.com";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Jahid Visuals",
    url: siteUrl,
    logo: `${siteUrl}/android-chrome-512x512.png`,
    sameAs: [
      "https://www.instagram.com/jahidvisuals",
      "https://www.linkedin.com/in/jah1dhasan",
      "https://x.com/jahidvisualss",
    ],
  };

  return (
    <MainLayout>
      {children}
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
    </MainLayout>
  );
}
