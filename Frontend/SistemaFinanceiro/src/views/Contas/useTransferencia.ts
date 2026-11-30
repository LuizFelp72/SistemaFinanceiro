import { useState, type FormEvent } from "react";
import { api } from "../../services/api";
import type { Conta } from "./accounts";

export function useTransferencia(
  origem: Conta,
  saved: (message: string) => void,
) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      await api("/transactions", {
        method: "POST",
        body: JSON.stringify({
          tipo: "transferencia",
          descricao: fields.get("descricao"),
          data: fields.get("data"),
          valor: String(fields.get("valor")).replace(",", "."),
          conta_id: origem.id,
          conta_destino_id: fields.get("destino"),
        }),
      });
      saved("Transferência concluída.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao transferir.");
      setBusy(false);
    }
  }

  return { busy, error, submit };
}
