import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { PillarsSection } from "@/components/landing/PillarsSection";
import { BlogPreviewSection } from "@/components/landing/BlogPreviewSection";
import { FeaturedGuidesSection } from "@/components/landing/FeaturedGuidesSection";
import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FinalCTASection } from "@/components/landing/FinalCTASection";
import { Footer } from "@/components/landing/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Faith&Bible | Protestant Bible, Prayers, Devotionals & Study Guides</title>
        <meta
          name="description"
          content="English Protestant resources: the Holy Bible (66 books), Christian prayers, daily devotionals, Bible study, Reformation teaching, and Christian living—optimized for search and discipleship."
        />
        <meta
          name="keywords"
          content="Protestant Bible, Bible study online, Christian prayers, daily devotional English, Five Solas, Christian living"
        />
        <link rel="canonical" href="https://faithandbible.com/" />
        <meta
          property="og:title"
          content="Faith&Bible | Protestant Bible, Prayers & Bible Study"
        />
        <meta
          property="og:description"
          content="Six pillars of Scripture-first Protestant faith: Bible, prayer, devotionals, study, Reformation beliefs, and everyday Christian life."
        />
        <meta property="og:url" content="https://faithandbible.com/" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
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
