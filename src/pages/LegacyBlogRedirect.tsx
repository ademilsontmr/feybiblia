import { Navigate, useParams } from "react-router-dom";

/** Maps legacy Portuguese Catholic blog slugs to new Protestant English URLs (SEO preservation). */
const SLUG_REDIRECTS: Record<string, string> = {
  "como-rezar-rosario": "/oraciones/padre-nuestro-significado",
  "plano-leitura-biblia-2026": "/devocionales/plan-de-lectura-biblica-en-un-ano",
  "como-ler-biblia-em-um-ano-plano-2026": "/devocionales/plan-de-lectura-biblica-en-un-ano",
  "lectio-divina": "/estudio-biblico/que-es-sola-scriptura",
  "lectio-divina-guia-passo-a-passo": "/estudio-biblico/que-es-sola-scriptura",
  "os-quatro-evangelhos-diferencas-riquezas": "/estudio-biblico/estudio-del-evangelio-de-juan",
  "diferenca-catolicos-evangelicos": "/protestantismo/que-es-el-protestantismo",
  "o-que-e-graca-santificante-amizade-de-deus": "/estudio-biblico/estudio-del-fruto-del-espiritu",
  "sete-dons-espirito-santo-como-usar": "/estudio-biblico/estudio-del-fruto-del-espiritu",
  "oracao-pai-nosso": "/oraciones/padre-nuestro-significado",
  "fe-e-saude-mental-ansiedade": "/vida-cristiana/fe-y-salud-mental",
  "como-transmitir-fe-filhos-era-digital": "/vida-cristiana/ensenar-la-biblia-a-los-ninos-en-casa",
  "namoro-santo-castidade-2026": "/vida-cristiana/matrimonio-cristiano-principios-biblicos",
};

export function LegacyBlogRedirect() {
  const { slug } = useParams();
  if (!slug) {
    return <Navigate to="/blog/" replace />;
  }
  const target = SLUG_REDIRECTS[slug] ?? "/blog";
  return <Navigate to={target} replace />;
}
