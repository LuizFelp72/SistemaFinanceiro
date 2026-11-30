import { useState } from "react";
import type { EditAction } from "../../components/FinanceEditor";
import { label, type Ledger, type Row } from "../../services/finance";
import { createViewContext } from "../../utils/createViewContext";
import { formatarMoeda } from "../../utils/financeiro";

export type Catalog = "categories" | "goals" | "payment-methods";

const pages = {
  categories: [
    "Categorias",
    "Organize suas receitas e despesas",
    "Nova categoria",
  ],
  goals: ["Metas", "Acompanhe seus objetivos financeiros", "Nova meta"],
  "payment-methods": [
    "Métodos de pagamento",
    "Gerencie as formas de pagamento dos lançamentos",
    "Novo método",
  ],
};

function montarMetricas(
  resource: Catalog,
  rows: Row[],
): [string, string | number][] {
  const contar = (campo: string, valor: string) =>
    rows.filter((r) => r[campo] === valor).length;
  const somar = (campo: string) =>
    formatarMoeda(rows.reduce((n, r) => n + Number(r[campo]), 0));

  if (resource === "goals")
    return [
      ["Total de metas", rows.length],
      ["Em andamento", contar("status", "ativa")],
      ["Valor das metas", somar("valor_objetivo")],
      ["Acumulado", somar("valor_atual")],
    ];
  if (resource === "categories")
    return [
      ["Categorias", rows.length],
      ["De despesa", contar("tipo", "despesa")],
      ["De receita", contar("tipo", "receita")],
    ];
  return [
    ["Métodos", rows.length],
    ["Ativos", contar("ativo", "true")],
  ];
}

interface Props {
  resource: Catalog;
  db: Ledger;
  reload(): void;
}

function useCatalogoState({ resource, db, reload }: Props) {
  const [query, setQuery] = useState("");
  const [action, setAction] = useState<EditAction | null>(null);
  const [title, subtitle, cta] = pages[resource];
  const rows = db[resource];

  const counts = new Map<string, number>();
  for (const t of db.transactions)
    counts.set(t.categoria_id, (counts.get(t.categoria_id) ?? 0) + 1);

  const filtered = rows.filter((r) =>
    (r.nome + " " + label(r.tipo || r.status))
      .toLocaleLowerCase()
      .includes(query.trim().toLocaleLowerCase()),
  );

  return {
    resource,
    db,
    title,
    subtitle,
    cta,
    total: rows.length,
    filtered,
    counts,
    metrics: montarMetricas(resource, rows),
    query,
    setQuery,
    action,
    abrirCriacao: () => setAction({ mode: "create" }),
    abrirAcao: (mode: "edit" | "delete", row: Row) => setAction({ mode, row }),
    fecharAcao: () => setAction(null),
    aoSalvar() {
      setAction(null);
      reload();
    },
  };
}

export const [CatalogoProvider, useCatalogo] = createViewContext(
  "Catalogo",
  useCatalogoState,
);
