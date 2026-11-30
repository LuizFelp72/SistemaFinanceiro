import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../../services/api";

export function useRecovery() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    setError("");
    setBusy(true);
    try {
      if (token && form.get("senha") !== form.get("confirmacao"))
        throw new Error("As senhas não coincidem.");
      await api(
        token ? "/auth/reset-password" : "/auth/forgot-password",
        {
          method: "POST",
          body: JSON.stringify(
            token
              ? { token, nova_senha: form.get("senha") }
              : { email: form.get("email") },
          ),
        },
        false,
      );
      setSuccess(
        token
          ? "Senha redefinida. Faça login com a nova senha."
          : "Se o e-mail estiver cadastrado, você receberá as instruções.",
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível continuar.");
    } finally {
      setBusy(false);
    }
  }

  return { token, busy, error, success, submit };
}
