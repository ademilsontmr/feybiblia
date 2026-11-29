import { useState, useCallback, useEffect } from "react";
import {
  StoredQuizSession,
  readQuizSession,
  createQuizSession,
  patchQuizSession,
  saveQuizAnswers,
  clearQuizSessionStorage,
  markQuizPaid,
} from "@/lib/quizStorage";

export type QuizSession = StoredQuizSession;

export function useQuizSession() {
  const [session, setSession] = useState<StoredQuizSession | null>(() => readQuizSession());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSession(readQuizSession());
  }, []);

  const sessionId = session?.id ?? null;

  const createSession = useCallback(async () => {
    setLoading(true);
    try {
      const newSession = createQuizSession();
      setSession(newSession);
      return newSession;
    } catch (err) {
      console.error("Error creating session:", err);
      setError("No se pudo iniciar la sesión del test.");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateAnswers = useCallback(async (answers: number[]) => {
    try {
      const updated = saveQuizAnswers(answers);
      setSession(updated);
      return true;
    } catch (err) {
      console.error("Error updating answers:", err);
      return false;
    }
  }, []);

  const updateUserData = useCallback(
    async (name: string, phone: string, email?: string) => {
      const updated = patchQuizSession({
        user_name: name,
        user_whatsapp: phone,
        user_email: email ?? null,
        completed_at: nowIso(),
      });
      if (updated) setSession(updated);
      return Boolean(updated);
    },
    []
  );

  const markAsPaid = useCallback(async () => {
    const updated = markQuizPaid();
    if (updated) setSession(updated);
    return Boolean(updated);
  }, []);

  const clearSession = useCallback(() => {
    clearQuizSessionStorage();
    setSession(null);
  }, []);

  const refreshSession = useCallback(async () => {
    setSession(readQuizSession());
  }, []);

  return {
    sessionId,
    session,
    loading,
    error,
    createSession,
    updateAnswers,
    updateUserData,
    markAsPaid,
    clearSession,
    refreshSession,
  };
}

function nowIso() {
  return new Date().toISOString();
}
