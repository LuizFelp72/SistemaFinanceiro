import { useState, type FormEvent } from "react";
import { useAuth, type User } from "../../auth/session";
import { api, setStoredToken } from "../../services/api";

export function useProfileForm(password: boolean) {
  const { user, updateUser } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setError("");
    setSuccess("");
    if (password && data.nova_senha !== data.confirmacao) {
      setError("As senhas não coincidem.");
      return;
    }
    setBusy(true);
    try {
      if (password) {
        const result = await api<{ token: string }>("/auth/password", {
          method: "POST",
          body: JSON.stringify({
            senha_atual: data.senha_atual,
            nova_senha: data.nova_senha,
          }),
        });
        setStoredToken(result.token);
        form.reset();
      } else {
        const result = await api<User>("/auth/me", {
          method: "PATCH",
          body: JSON.stringify(data),
        });
        updateUser(result);
      }
      setSuccess(
        password
          ? "Senha alterada. As outras sessões foram encerradas."
          : "Perfil atualizado.",
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível salvar.");
    } finally {
      setBusy(false);
    }
  }

  return { user, busy, error, success, submit };
}
