import { useMemo, useState } from "react";
import type { EditAction } from "../../components/FinanceEditor";
import type { Bem, CategoriaBem } from "../../services/bens/bens.types";
import type { Ledger } from "../../services/finance";
import { createViewContext } from "../../utils/createViewContext";

const CATEGORIAS_POR_TIPO: Record<string, CategoriaBem> = {
  "imóvel": "Imóveis",
  "imóveis": "Imóveis",
  "veículo": "Veículos",
  "veículos": "Veículos",
  "investimento": "Investimentos",
  "investimentos": "Investimentos",
};

const somar = (lista: Bem[]) => lista.reduce((total, bem) => total + bem.valorAtual, 0);

function usePatrimonioState({ db, reload }: { db: Ledger; reload(): void }) {
  const [action, setAction] = useState<EditAction | null>(null);
  const [moeda, setMoeda] = useState("BRL");
  const [categoria, setCategoria] = useState<CategoriaBem | "todos">("todos");
  const [busca, setBusca] = useState("");
  const [detalhe, setDetalhe] = useState<Bem | null>(null);

  const moedas = useMemo(
    () => Array.from(new Set(["BRL", "USD", "EUR", ...db.assets.map((a) => a.moeda || "BRL")])),
    [db],
  );
  const bens = useMemo(
    () =>
      db.assets
        .filter((a) => (a.moeda || "BRL") === moeda)
        .map((a) => ({
          id: a.id,
          nome: a.nome,
          categoria: CATEGORIAS_POR_TIPO[a.tipo.toLocaleLowerCase("pt-BR")] ?? "Outros",
          valorAtual: Number(a.valor_atual),
          dataAquisicao: a.data_aquisicao,
          variacao: Number(a.valor_aquisicao)
            ? (Number(a.valor_atual) / Number(a.valor_aquisicao) - 1) * 100
            : NaN,
        })),
    [db, moeda],
  );

  const investimentos = bens.filter((bem) => bem.categoria === "Investimentos");
  const totalInvestimentos = somar(investimentos);
  const totalBens = somar(bens.filter((bem) => bem.categoria !== "Investimentos"));
  const filtrados = bens.filter(
    (bem) =>
      (categoria === "todos" || bem.categoria === categoria) &&
      bem.nome.toLocaleLowerCase("pt-BR").includes(busca.toLocaleLowerCase("pt-BR").trim()),
  );

  return {
    db,
    moeda,
    setMoeda,
    moedas,
    bens,
    filtrados,
    totalBens,
    totalInvestimentos,
    quantidadeInvestimentos: investimentos.length,
    categoria,
    setCategoria,
    busca,
    setBusca,
    detalhe,
    setDetalhe,
    action,
    abrirCriacao: () => setAction({ mode: "create" }),
    abrirAcao: (mode: "edit" | "delete", id: string) =>
      setAction({ mode, row: db.assets.find((r) => r.id === id) }),
    fecharAcao: () => setAction(null),
    aoSalvar() {
      setAction(null);
      reload();
    },
  };
}

export const [PatrimonioProvider, usePatrimonio] = createViewContext(
  "Patrimonio",
  usePatrimonioState,
);
