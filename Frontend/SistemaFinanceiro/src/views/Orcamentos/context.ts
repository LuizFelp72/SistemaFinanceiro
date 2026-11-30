import { useState, type FormEvent } from "react";
import { useToast } from "../../components/toast";
import { api } from "../../services/api";
import type { Ledger } from "../../services/finance";
import { createViewContext } from "../../utils/createViewContext";
import { centavos } from "../Contas/accounts";
import { dataISO } from "../Dashboard/dashboard.utils";

export type Limit = {
  id: string;
  month: string;
  category: string;
  amount: string;
  currency: string;
  spent: string;
};

function useOrcamentosState({ db, reload }: { db: Ledger; reload(): void }) {
  const notify = useToast();
  const [month, setMonth] = useState(dataISO(new Date()).slice(0, 7));
  const [currency, setCurrency] = useState("BRL");
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<Limit | null>(null);
  const [deleting, setDeleting] = useState<Limit | null>(null);
  const [error, setError] = useState("");

  const limits: Limit[] = db.budgets.map((b) => ({
    id: b.id,
    month: b.mes,
    category: b.categoria_id,
    amount: b.valor_limite,
    currency: b.moeda,
    spent: b.valor_gasto,
  }));
  const categories = db.categories.filter((c) => c.tipo === "despesa");
  const currencies = Array.from(
    new Set([
      "BRL",
      "USD",
      "EUR",
      ...db.accounts.map((a) => a.moeda),
      ...limits.map((l) => l.currency),
    ]),
  );
  const shown = limits.filter((l) => l.month === month && l.currency === currency);
  const planned = shown.reduce((s, l) => s + centavos(l.amount), 0n);
  const spent = shown.reduce((s, l) => s + centavos(l.spent), 0n);
  const noLimite = shown.filter((l) => centavos(l.spent) >= centavos(l.amount)).length;

  async function persist(method: string, limit: Limit) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await api("/budgets" + (method === "POST" ? "" : "/" + limit.id), {
        method,
        body:
          method === "DELETE"
            ? undefined
            : JSON.stringify({
                mes: limit.month,
                categoria_id: limit.category,
                moeda: limit.currency,
                valor_limite: limit.amount,
              }),
      });
      notify(
        method === "DELETE"
          ? "Orçamento excluído com sucesso."
          : method === "PATCH"
            ? "Orçamento atualizado com sucesso."
            : "Orçamento criado com sucesso.",
      );
      setEditing(null);
      setDeleting(null);
      reload();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível salvar.");
    } finally {
      setBusy(false);
    }
  }

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;
    const form = new FormData(e.currentTarget);
    persist(limits.some((l) => l.id === editing.id) ? "PATCH" : "POST", {
      ...editing,
      category: String(form.get("categoria")),
      amount: String(form.get("valor")).replace(",", "."),
    });
  }

  return {
    month,
    setMonth,
    currency,
    setCurrency,
    currencies,
    categories,
    shown,
    planned,
    spent,
    noLimite,
    busy,
    error,
    editing,
    deleting,
    save,
    abrirCriacao() {
      setError("");
      setEditing({
        id: crypto.randomUUID(),
        month,
        category: "",
        amount: "",
        currency,
        spent: "0",
      });
    },
    abrirEdicao(limit: Limit) {
      setError("");
      setEditing(limit);
    },
    abrirExclusao(limit: Limit) {
      setError("");
      setDeleting(limit);
    },
    fecharEdicao: () => setEditing(null),
    fecharExclusao: () => setDeleting(null),
    excluir() {
      if (deleting) persist("DELETE", deleting);
    },
  };
}

export const [OrcamentosProvider, useOrcamentos] = createViewContext(
  "Orcamentos",
  useOrcamentosState,
);
