import { Helmet } from "react-helmet-async";
import { SITE_NAME, absoluteUrl, isoDateTime } from "@/lib/site";
import { webPageJsonLd } from "@/lib/structuredData";
import { ogImageFor } from "@/lib/ogImage";

export { organizationJsonLd, articleJsonLd, faqPageJsonLd, breadcrumbJsonLd } from "@/lib/structuredData";

type PageSEOProps = {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  ogType?: string;
  article?: { publishedTime?: string; modifiedTime?: string; section?: string };
  /** What the share card shows, if not the page title (chapters show their book's card). */
  imageTitle?: string;
};

export function PageSEO({
  title,
  description,
  path,
  keywords,
  noindex = false,
  jsonLd,
  ogType = "website",
  article,
  imageTitle,
}: PageSEOProps) {
  const image = ogImageFor(path, imageTitle ?? title);
  const url = absoluteUrl(path);
  const schema = jsonLd ?? (noindex ? undefined : webPageJsonLd({ title, description, path }));

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="es" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
      )}
      <meta name="publisher" content={SITE_NAME} />
      <meta property="article:publisher" content={absoluteUrl("/")} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={ogType} />
      {article?.publishedTime && <meta property="article:published_time" content={isoDateTime(article.publishedTime)} />}
      {article?.modifiedTime && <meta property="article:modified_time" content={isoDateTime(article.modifiedTime)} />}
      {article?.section && <meta property="article:section" content={article.section} />}
      <meta property="og:image" content={image.url} />
      <meta property="og:image:secure_url" content={image.url} />
      <meta property="og:image:type" content={image.type} />
      <meta property="og:image:width" content={String(image.width)} />
      <meta property="og:image:height" content={String(image.height)} />
      <meta property="og:image:alt" content={image.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={image.url} />
      <meta name="twitter:image:alt" content={image.alt} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {schema &&
        (Array.isArray(schema) ? schema : [schema]).map((item, index) => (
          <script key={index} type="application/ld+json">
            {JSON.stringify(item)}
          </script>
        ))}
    </Helmet>
  );
}

