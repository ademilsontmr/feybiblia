import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { PageSEO } from "@/components/seo/PageSEO";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { markQuizPaid, readQuizSession } from "@/lib/quizStorage";
import { SITE_EMAIL } from "@/lib/site";
import { QuizFlowFooter } from "@/components/quiz/QuizFlowFooter";

const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [missingQuiz, setMissingQuiz] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;
    const sessionId = new URLSearchParams(window.location.search).get("session_id");

    async function unlock() {
      const session = readQuizSession();
      if (!session?.answers?.length) {
        setMissingQuiz(true);
        setReady(true);
        return;
      }

      if (!sessionId) {
        setPaymentError("Stripe no devolvió una sesión de pago. Completa el pago de nuevo en este dispositivo.");
        setReady(true);
        return;
      }

      let res: Response;
      let data: { paid?: boolean; error?: string } = {};
      try {
        res = await fetch(`/api/verify-checkout?session_id=${encodeURIComponent(sessionId)}`);
        data = (await res.json().catch(() => ({}))) as { paid?: boolean; error?: string };
      } catch {
        setPaymentError("No se pudo verificar el pago. Revisa tu conexión e inténtalo de nuevo.");
        setReady(true);
        return;
      }
      if (!res.ok || !data.paid) {
        setPaymentError(data.error || "El pago aún no está confirmado.");
        setReady(true);
        return;
      }

      markQuizPaid();
      setReady(true);
      timer = window.setTimeout(() => navigate("/resultados-del-test", { replace: true }), 1200);
    }

    void unlock();
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <>
      <PageSEO
        title="Confirmación de pago | Fe y Biblia"
        description="Recibimos tu pago. Accede a los resultados completos de tu test de fe protestante."
        path="/pago-exitoso"
        noindex
        keywords={getStaticPageKeywords("/pago-exitoso")}
      />
      <h1 className="sr-only">Confirmación de pago | Fe y Biblia</h1>
      <div className="flex min-h-screen flex-col bg-background">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative flex flex-1 items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            {!ready && (
              <>
                <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
                <CardTitle>Confirmando el pago…</CardTitle>
              </>
            )}

            {ready && !missingQuiz && !paymentError && (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle>¡Pago confirmado!</CardTitle>
              </>
            )}

            {ready && !missingQuiz && paymentError && (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mx-auto mb-4">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <CardTitle>Pago no confirmado</CardTitle>
              </>
            )}

            {ready && missingQuiz && (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mx-auto mb-4">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
                <CardTitle>No se encontraron los datos del test</CardTitle>
              </>
            )}
          </CardHeader>

          <CardContent className="text-center space-y-4">
            {!ready && (
              <p className="text-muted-foreground">Desbloqueando tus resultados completos en este dispositivo…</p>
            )}

            {ready && !missingQuiz && !paymentError && (
              <>
                <p className="text-muted-foreground">Redirigiendo a tus resultados completos…</p>
                <Button onClick={() => navigate("/resultados-del-test", { replace: true })} className="w-full">
                  Ver resultados completos
                </Button>
              </>
            )}

            {ready && !missingQuiz && paymentError && (
              <>
                <p className="text-muted-foreground">{paymentError}</p>
                <Button onClick={() => navigate("/pago")} className="w-full">
                  Volver al pago
                </Button>
              </>
            )}

            {ready && missingQuiz && (
              <>
                <p className="text-muted-foreground">
                  Completa el test en el mismo navegador donde pagaste, o vuelve a hacer el test y
                  escribe a {SITE_EMAIL} si se te hizo el cobro.
                </p>
                <Button onClick={() => navigate("/test")} className="w-full">
                  Hacer el test
                </Button>
              </>
            )}
          </CardContent>
        </Card>
        </div>
        <QuizFlowFooter />
      </div>
    </>
  );
};

export default PaymentSuccessPage;
