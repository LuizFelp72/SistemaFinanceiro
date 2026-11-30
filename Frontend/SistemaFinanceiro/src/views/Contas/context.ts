import { useEffect, useState } from "react";
import { createViewContext } from "../../utils/createViewContext";
import { centavos, dinheiro, listarContas, type Conta } from "./accounts";
import type { Action } from "./useAccountForm";

type Movimento = { mode: "extrato" | "transferir"; conta: Conta };

function resumirContas(contas: Conta[]) {
  const totals = new Map<string, bigint>();
  const highest = new Map<string, Conta>();
  for (const conta of contas) {
    const balance = centavos(conta.saldo_atual);
    totals.set(conta.moeda, (totals.get(conta.moeda) ?? 0n) + balance);
    const previous = highest.get(conta.moeda);
    if (!previous || balance > centavos(previous.saldo_atual)) highest.set(conta.moeda, conta);
  }
  const active = contas.filter((c) => c.ativo).length;
  const inactive = contas.length - active;
  return [
    {
      title: "Saldo total",
      lines: Array.from(totals, ([currency, sum]) => dinheiro(sum, currency)),
    },
    {
      title: "Contas ativas",
      lines: [String(active)],
      hint: `${inactive} ${inactive === 1 ? "inativa" : "inativas"}`,
    },
    {
      title: "Maior saldo",
      lines: Array.from(
        highest.values(),
        (c) => dinheiro(centavos(c.saldo_atual), c.moeda) + " · " + c.nome,
      ),
    },
  ];
}

function useContasState() {
  const [contas, setContas] = useState<Conta[] | null>(null);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");
  const [action, setAction] = useState<Action | null>(null);
  const [movimento, setMovimento] = useState<Movimento | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    listarContas(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setContas(result);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      });
    return () => controller.abort();
  }, [version]);

  function reload() {
    setError("");
    setContas(null);
    setVersion((v) => v + 1);
  }

  return {
    contas,
    resumo: resumirContas(contas ?? []),
    error,
    reload,
    /** Contas que podem receber transferência: ativas e de mesma moeda. */
    destinos: (origem: Conta) =>
      (contas ?? []).filter((c) => c.ativo && c.id !== origem.id && c.moeda === origem.moeda),
    action,
    setAction,
    movimento,
    setMovimento,
    notice,
    fecharAviso: () => setNotice(""),
    saved(message: string) {
      setAction(null);
      setMovimento(null);
      setNotice(message);
      reload();
    },
  };
}

export const [ContasProvider, useContas] = createViewContext("Contas", useContasState);
