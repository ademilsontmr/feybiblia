import { SITE_URL } from "@/lib/site";

export function QuizFlowFooter() {
  return (
    <footer className="py-6 text-center">
      <a href={SITE_URL} className="text-sm font-medium text-primary hover:underline">
        {SITE_URL}
      </a>
    </footer>
  );
}
