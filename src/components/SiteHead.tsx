import { Helmet } from "react-helmet-async";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import { organizationJsonLd } from "@/components/seo/PageSEO";

export function SiteHead() {
  const socialImageUrl = absoluteUrl("/og-image.png");

  return (
    <Helmet>
      <html lang="es" />
      <meta name="author" content={SITE_NAME} />
      <meta name="publisher" content={SITE_NAME} />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="article:publisher" content={SITE_URL} />
      <meta property="og:locale" content="es_LA" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={socialImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE_NAME} — guías bíblicas protestantes, versículos y oraciones`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={socialImageUrl} />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />
      <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
      <link rel="sitemap" type="application/xml" title="Sitemap" href={`${SITE_URL}/sitemap.xml`} />
      <script type="application/ld+json">{JSON.stringify(organizationJsonLd())}</script>
    </Helmet>
  );
}
