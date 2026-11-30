import { useState, type FormEvent } from "react";
import { api } from "../../services/api";
import type { Conta } from "./accounts";

export type Action =
  { mode: "new" } | { mode: "edit" | "delete"; conta: Conta };

export function useAccountForm(
  action: Action,
  saved: (message: string) => void,
) {
  const conta = action.mode === "new" ? undefined : action.conta;
  const removing = action.mode === "delete";
  const [moeda, setMoeda] = useState(conta?.moeda ?? "BRL");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const body = removing
      ? undefined
      : JSON.stringify({
          nome: String(form.get("nome")).trim(),
          tipo: form.get("tipo"),
          saldo_inicial: String(form.get("saldo")).replace(",", "."),
          moeda: String(form.get("moeda")).toUpperCase(),
          ativo: form.has("ativo"),
        });
    setBusy(true);
    setError("");
    try {
      await api("/accounts" + (conta ? "/" + conta.id : ""), {
        method: removing ? "DELETE" : conta ? "PATCH" : "POST",
        body,
      });
      saved(
        removing
          ? "Conta excluída."
          : conta
            ? "Alterações salvas."
            : "Conta criada.",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao salvar.");
      setBusy(false);
    }
  }

  return { conta, removing, moeda, setMoeda, busy, error, submit };
}
