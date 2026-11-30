import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/session";

export function useLogin() {
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  async function submit(data: {
    email: string;
    password: string;
    nome?: string;
  }) {
    setBusy(true);
    setError("");
    try {
      await signIn(
        data.email,
        data.password,
        creating ? data.nome?.trim() : undefined,
      );
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao entrar.");
    } finally {
      setBusy(false);
    }
  }

  function alternarModo() {
    setCreating(!creating);
    setError("");
  }

  return { error, creating, busy, submit, alternarModo };
}
