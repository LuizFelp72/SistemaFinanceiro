import { useEffect, useState } from "react";
import { api } from "../../services/api";
import type { Conta } from "./accounts";

interface Extrato {
  data: {
    id: string;
    descricao: string;
    data: string;
    valor: string;
    tipo: string;
    conta_id: string;
    status: string;
  }[];
  total: number;
}

export function useExtrato(conta: Conta) {
  const [page, setPage] = useState(1);
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<Extrato | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    api<Extrato>(`/transactions?conta_id=${conta.id}&limit=10&page=${page}`, {
      signal: controller.signal,
    })
      .then((data) => {
        if (!controller.signal.aborted) setResult(data);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      });
    return () => controller.abort();
  }, [conta.id, page, retry]);

  return {
    page,
    result,
    error,
    go(next: number) {
      setResult(null);
      setError("");
      setPage(next);
    },
    tentarNovamente() {
      setError("");
      setRetry((r) => r + 1);
    },
  };
}
