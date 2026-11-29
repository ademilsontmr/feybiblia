import { Link } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { PageSEO } from "@/components/seo/PageSEO";
import { SITE_EMAIL } from "@/lib/site";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";

export default function TermsOfUse() {
  return (
    <>
      <PageSEO
        title="Términos de uso | Fe y Biblia"
        description="Términos de uso de los recursos bíblicos protestantes, tests y contenido editorial de Fe y Biblia."
        keywords={getStaticPageKeywords("/terminos")}
        path="/terminos"
      />

      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="contenido">

        <div className="bg-background-muted/50 py-3">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm text-text-muted">
              <Link to="/" className="hover:text-accent">
                Inicio
              </Link>
              <span>/</span>
              <span className="text-text">Términos de uso</span>
            </nav>
          </div>
        </div>

        <article className="py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link to="/" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-8">
              <ArrowLeft className="w-4 h-4" />
              Volver al inicio
            </Link>

            <header className="mb-8">
              <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">Legal</span>
                <span className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  Última actualización: 29 de diciembre de 2024
                </span>
              </div>

              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6">Términos de uso</h1>
            </header>

            <div className="prose prose-lg max-w-none text-text">
              <p className="leading-relaxed mb-6">
                Bienvenido a Fe y Biblia. Al acceder a este sitio web o utilizarlo, aceptas estos Términos de uso. Si
                no estás de acuerdo, por favor no utilices el sitio.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">1. Aceptación de los términos</h2>
              <p className="leading-relaxed mb-6">
                El uso de feybiblia.com constituye la aceptación de estos términos. Podemos actualizarlos en cualquier
                momento; si continúas usando el sitio después de los cambios, aceptas los términos revisados. Te
                recomendamos revisar esta página periódicamente.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">2. Propiedad intelectual</h2>
              <p className="leading-relaxed mb-6">
                El contenido de este sitio —incluidos textos, gráficos, logotipos, íconos, imágenes y software— es
                propiedad de Fe y Biblia o de sus licenciantes y está protegido por las leyes de derechos de autor
                aplicables. No puedes copiar, distribuir ni modificar el contenido sin autorización previa por escrito,
                salvo para uso personal y no comercial, manteniendo intactos los avisos de derechos de autor. El texto
                bíblico de la Reina-Valera 1909 es de dominio público.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">3. Uso del contenido</h2>
              <p className="leading-relaxed mb-6">
                El material de Fe y Biblia se ofrece con fines informativos y de formación espiritual. No constituye
                consejería profesional ni asesoramiento médico o legal. Los resultados del test y las guías son
                herramientas educativas, no garantías de un resultado espiritual.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">4. Exención de responsabilidad</h2>
              <p className="leading-relaxed mb-6">
                Nos esforzamos por ofrecer contenido preciso y fiel a las Escrituras, pero no garantizamos que toda la
                información sea completa o esté libre de errores. Usas el sitio bajo tu propio riesgo. En la máxima
                medida permitida por la ley, Fe y Biblia no se hace responsable de daños directos o indirectos derivados
                del uso del sitio o de la imposibilidad de usarlo.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">5. Enlaces de terceros</h2>
              <p className="leading-relaxed mb-6">
                El sitio puede incluir enlaces a sitios web de terceros o a procesadores de pago. No controlamos su
                contenido ni sus prácticas, y no somos responsables de ninguna pérdida o daño derivado del uso que hagas
                de esos servicios.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">6. Privacidad</h2>
              <p className="leading-relaxed mb-6">
                El uso del sitio también se rige por nuestra{" "}
                <Link to="/privacidad/" className="text-accent hover:underline">
                  Política de privacidad
                </Link>
                , que explica cómo recopilamos y protegemos la información personal.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">7. Test de pago y reembolsos</h2>
              <p className="leading-relaxed mb-6">
                El acceso al test de pago se entrega de forma digital en tu dispositivo después de completar el pago. Si tienes problemas con el cobro, escribe a{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="text-accent hover:underline">
                  {SITE_EMAIL}
                </a>{" "}
                con los datos de tu recibo. Los reembolsos se gestionan conforme a las políticas de nuestro proveedor de pagos, cuando corresponda.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">8. Ley aplicable</h2>
              <p className="leading-relaxed mb-6">
                Estos términos se rigen por las leyes de los Estados Unidos, sin tener en cuenta los principios sobre
                conflicto de leyes. Las controversias se resolverán ante los tribunales competentes, salvo que la
                legislación de protección al consumidor aplicable en tu país de residencia disponga otra cosa.
              </p>

              <p className="mt-12 text-sm text-text-muted italic">
                ¿Tienes preguntas sobre estos Términos? Escribe a{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="text-accent hover:underline">
                  {SITE_EMAIL}
                </a>{" "}
                o visita nuestra{" "}
                <Link to="/contacto/" className="text-accent hover:underline">
                  página de contacto
                </Link>
                .
              </p>
            </div>
          </div>
        </article>

        </main>

        <Footer />
      </div>
    </>
  );
}
