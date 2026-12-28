import AboutSection from "@/components/home/about-section/about-section";
import HeroSection from "@/components/home/hero-section";
import PortfolioSection from "@/components/home/portfolio/portfolio-section";
import ServiceSection from "@/components/home/service-section/service-section";
import TestimonialSection from "@/components/home/testimonial-section/testimonial-section";
import FaqSection from "@/components/home/faq-section/faq-section";
import ContactSection from "@/components/home/contact-section/contact-section";
import { getSiteContent } from "@/lib/content/store";

// Admin edits must show on the next page load.
export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getSiteContent();

  return (
    <main>
      <section>
        <HeroSection content={content.hero} />
      </section>
      <section>
        <AboutSection content={content.about} />
      </section>
      <section>
        <PortfolioSection content={content.portfolio} />
      </section>
      <section>
        <ServiceSection content={content.services} />
      </section>
      <section>
        <TestimonialSection content={content.testimonials} />
      </section>
      <section>
        <ContactSection content={content.contact} />
      </section>
      <section>
        <FaqSection content={content.faq} />
      </section>
    </main>
  );
}
