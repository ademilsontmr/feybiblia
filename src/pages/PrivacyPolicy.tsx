import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { PageSEO } from "@/components/seo/PageSEO";
import { SITE_EMAIL } from "@/lib/site";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";

export default function PrivacyPolicy() {
  return (
    <>
      <PageSEO
        title="Política de privacidad | Fe y Biblia"
        description="Política de privacidad de Fe y Biblia: cómo recopilamos, usamos y protegemos los datos personales en nuestro sitio bíblico protestante."
        keywords={getStaticPageKeywords("/privacidad")}
        path="/privacidad"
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
              <span className="text-text">Política de privacidad</span>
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
                  <ShieldCheck className="w-4 h-4" />
                  Última actualización: 29 de diciembre de 2024
                </span>
              </div>

              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6">
                Política de privacidad
              </h1>
            </header>

            <div className="prose prose-lg max-w-none text-text">
              <p className="leading-relaxed mb-6">
                En Fe y Biblia, tu privacidad es importante. Esta Política de privacidad explica qué información
                personal recopilamos, cómo la usamos y cómo la protegemos cuando utilizas feybiblia.com.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">1. Información que recopilamos</h2>
              <p className="leading-relaxed mb-6">
                Recopilamos la información que nos proporcionas voluntariamente cuando haces el test de fe, te pones en
                contacto con nosotros o te suscribes para recibir novedades. Esto puede incluir tu nombre, tu correo
                electrónico, tus respuestas al test y cualquier mensaje que nos envíes.
              </p>
              <p className="leading-relaxed mb-6">
                El progreso y los resultados del test pueden guardarse en el almacenamiento local del navegador de tu
                dispositivo, para que puedas continuar o desbloquear los resultados de pago en el mismo navegador. No
                usamos una base de datos de cuentas de usuario para las sesiones del test, salvo que te indiquemos
                claramente lo contrario en un formulario específico.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">2. Cómo usamos la información</h2>
              <p className="leading-relaxed mb-4">Usamos la información recopilada para:</p>
              <ul className="list-disc list-inside space-y-2 mb-6">
                <li>Entregar los resultados del test y recursos relacionados para tu crecimiento espiritual.</li>
                <li>Procesar pagos a través de nuestros socios de pago (por ejemplo, Stripe).</li>
                <li>Enviar novedades o boletines solo si das tu consentimiento.</li>
                <li>Responder preguntas y solicitudes de soporte.</li>
                <li>Mejorar el contenido, el rendimiento y la experiencia de uso del sitio.</li>
              </ul>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">3. Protección de datos</h2>
              <p className="leading-relaxed mb-6">
                Aplicamos medidas técnicas y organizativas razonables para proteger la información personal. El acceso
                se limita a las personas que lo necesitan para operar Fe y Biblia. Ningún método de transmisión o
                almacenamiento es 100 % seguro, pero trabajamos para resguardar tus datos.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">4. Servicios de terceros</h2>
              <p className="leading-relaxed mb-6">
                No vendemos tu información personal. Podemos compartir datos con proveedores de confianza que nos ayudan
                a operar el sitio (alojamiento, correo electrónico, analítica o procesamiento de pagos), solo en la
                medida necesaria y bajo obligaciones de confidencialidad. Los datos de pago los gestiona el proveedor de
                pagos; no almacenamos números de tarjeta completos en nuestros servidores.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">5. Cookies</h2>
              <p className="leading-relaxed mb-6">
                Podemos usar cookies y tecnologías similares para recordar tus preferencias y entender cómo los
                visitantes usan el sitio. Puedes controlar las cookies desde la configuración de tu navegador.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">6. Tus derechos</h2>
              <p className="leading-relaxed mb-6">
                Según el lugar donde vivas, puedes tener derecho a acceder, corregir o eliminar la información personal
                que tenemos sobre ti. Para hacer una solicitud, escribe a{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="text-accent hover:underline">
                  {SITE_EMAIL}
                </a>{" "}
                o usa nuestra{" "}
                <Link to="/contacto/" className="text-accent hover:underline">
                  página de contacto
                </Link>
                .
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">7. Cambios en esta política</h2>
              <p className="leading-relaxed mb-6">
                Podemos actualizar esta Política de privacidad ocasionalmente. Los cambios se publicarán en esta página
                con una nueva fecha de &quot;Última actualización&quot;.
              </p>

              <p className="mt-12 text-sm text-text-muted italic">
                ¿Tienes preguntas sobre privacidad? Escríbenos a{" "}
                <a href={`mailto:${SITE_EMAIL}`} className="text-accent hover:underline">
                  {SITE_EMAIL}
                </a>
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
