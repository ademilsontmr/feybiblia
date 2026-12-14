import { Navbar } from "@/components/landing/Navbar";
import { PageSEO, organizationJsonLd } from "@/components/seo/PageSEO";
import { HeroSection } from "@/components/landing/HeroSection";
import { PillarsSection } from "@/components/landing/PillarsSection";
import { BlogPreviewSection } from "@/components/landing/BlogPreviewSection";
import { FeaturedGuidesSection } from "@/components/landing/FeaturedGuidesSection";
import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FinalCTASection } from "@/components/landing/FinalCTASection";
import { Footer } from "@/components/landing/Footer";
import { HOME_PAGE_KEYWORDS } from "@/lib/staticPageKeywords";
import { PILLARS } from "@/lib/pillars";

const HOME_TITLE = "Fe y Biblia | Biblia, oraciones, devocionales y estudio bíblico";
const HOME_DESCRIPTION =
  "Recursos protestantes en español: la Santa Biblia (66 libros), oraciones cristianas, devocionales diarios, estudio bíblico, enseñanza de la Reforma y vida cristiana.";

const Index = () => {
  return (
    <>
      <PageSEO
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        keywords={HOME_PAGE_KEYWORDS}
        path="/"
        jsonLd={organizationJsonLd({
          title: HOME_TITLE,
          description: HOME_DESCRIPTION,
          links: [...PILLARS.map((p) => p.path), "/versiculo-biblico-del-dia", "/versiculos-biblicos"],
        })}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="contenido">
          <HeroSection />
          <PillarsSection />
          <BlogPreviewSection />
          <FeaturedGuidesSection />
          <BenefitsSection />
          <HowItWorksSection />
          <TestimonialsSection />
          <FinalCTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
