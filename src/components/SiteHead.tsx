import { Helmet } from "react-helmet-async";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import { organizationJsonLd } from "@/components/seo/PageSEO";

export function SiteHead() {
  const logoUrl = absoluteUrl("/favicon.svg");

  return (
    <Helmet>
      <html lang="en" />
      <meta name="author" content={SITE_NAME} />
      <meta name="publisher" content={SITE_NAME} />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="article:publisher" content={SITE_URL} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={logoUrl} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:image" content={logoUrl} />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="apple-touch-icon" href="/favicon.svg" />
      <link rel="sitemap" type="application/xml" title="Sitemap" href={`${SITE_URL}/sitemap.xml`} />
      <script type="application/ld+json">{JSON.stringify(organizationJsonLd())}</script>
    </Helmet>
  );
}
