import { useEffect, useMemo, useState } from "react";
import type { EditAction } from "../../components/FinanceEditor";
import { api } from "../../services/api";
import { presentTransactions, type Ledger, type Row } from "../../services/finance";
import { createViewContext } from "../../utils/createViewContext";

export type Transacao = ReturnType<typeof presentTransactions>[number];

function useTransacoesState({ db, reloadRefs }: { db: Ledger; reloadRefs(): void }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [total, setTotal] = useState(0);
  const [fetchedKey, setFetchedKey] = useState("");
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  const [action, setAction] = useState<EditAction | null>(null);
  const [detalhe, setDetalhe] = useState<Transacao | null>(null);

  const [busca, setBusca] = useState("");
  const [buscaDebounced, setBuscaDebounced] = useState("");
  const [filtroConta, setFiltroConta] = useState("todas");
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroCategoria, setFiltroCategoria] = useState("todas");
  const [de, setDe] = useState("");
  const [ate, setAte] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const datasInvalidas = !!de && !!ate && ate < de;

  useEffect(() => {
    const id = window.setTimeout(() => setBuscaDebounced(busca.trim()), 250);
    return () => window.clearTimeout(id);
  }, [busca]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams({
      page: String(page + 1),
      limit: String(rowsPerPage),
    });
    if (buscaDebounced) params.set("busca", buscaDebounced);
    if (filtroConta !== "todas") params.set("conta_id", filtroConta);
    if (filtroTipo !== "todos") params.set("tipo", filtroTipo);
    if (filtroCategoria !== "todas") params.set("categoria_id", filtroCategoria);
    if (de) params.set("data_inicio", de);
    if (ate) params.set("data_fim", ate);
    return params.toString();
  }, [page, rowsPerPage, buscaDebounced, filtroConta, filtroTipo, filtroCategoria, de, ate]);

  const requestKey = `${queryString}#${version}`;
  const loading = !datasInvalidas && fetchedKey !== requestKey;

  useEffect(() => {
    if (datasInvalidas) return;
    const controller = new AbortController();
    api<{ data: Record<string, unknown>[]; total: number }>(`/transactions?${queryString}`, {
      signal: controller.signal,
    })
      .then((batch) => {
        if (controller.signal.aborted) return;
        // Exclusões (inclusive em outra sessão) podem reduzir a última página.
        const lastPage = Math.max(0, Math.ceil(batch.total / rowsPerPage) - 1);
        if (page > lastPage) {
          setRows([]);
          setTotal(batch.total);
          setError("");
          setPage(lastPage);
          return; // A mudança de página busca os registros do intervalo válido.
        }
        setRows(
          batch.data.map((row) =>
            Object.fromEntries(Object.entries(row).map(([k, v]) => [k, String(v ?? "")])),
          ),
        );
        setTotal(batch.total);
        setError("");
        setFetchedKey(requestKey);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Falha ao carregar transações.");
        setFetchedKey(requestKey);
      });
    return () => controller.abort();
  }, [queryString, requestKey, datasInvalidas, page, rowsPerPage]);

  const transacoes = useMemo(
    () => presentTransactions({ ...db, transactions: rows }),
    [db, rows],
  );

  /** Todo filtro alterado volta para a primeira página. */
  function aoFiltrar(setter: (valor: string) => void) {
    return (valor: string) => {
      setter(valor);
      setPage(0);
    };
  }

  function limparFiltros() {
    setBusca("");
    setBuscaDebounced("");
    setDe("");
    setAte("");
    setFiltroConta("todas");
    setFiltroCategoria("todas");
    setFiltroTipo("todos");
    setPage(0);
  }

  function recarregar() {
    setVersion((v) => v + 1);
  }

  return {
    db,
    transacoes,
    total,
    loading,
    error,
    recarregar,
    filtros: {
      busca,
      conta: filtroConta,
      tipo: filtroTipo,
      categoria: filtroCategoria,
      de,
      ate,
      datasInvalidas,
      ativos:
        !!busca ||
        !!de ||
        !!ate ||
        filtroConta !== "todas" ||
        filtroTipo !== "todos" ||
        filtroCategoria !== "todas",
      setBusca: aoFiltrar(setBusca),
      setConta: aoFiltrar(setFiltroConta),
      setTipo: aoFiltrar(setFiltroTipo),
      setCategoria: aoFiltrar(setFiltroCategoria),
      setDe: aoFiltrar(setDe),
      setAte: aoFiltrar(setAte),
      limpar: limparFiltros,
    },
    paginacao: {
      page,
      rowsPerPage,
      inicio: page * rowsPerPage,
      setPage,
      setRowsPerPage(valor: number) {
        setRowsPerPage(valor);
        setPage(0);
      },
    },
    action,
    abrirCriacao: () => setAction({ mode: "create" }),
    abrirAcao: (mode: "edit" | "delete", id: string) =>
      setAction({ mode, row: rows.find((r) => r.id === id) }),
    fecharAcao: () => setAction(null),
    aoSalvar() {
      setAction(null);
      recarregar();
      reloadRefs();
    },
    detalhe,
    setDetalhe,
  };
}

export const [TransacoesProvider, useTransacoes] = createViewContext(
  "Transacoes",
  useTransacoesState,
);
