import { useState } from "react";
import { presentTransactions, type Ledger } from "../../services/finance";
import { createViewContext } from "../../utils/createViewContext";
import { baixarCsv } from "../../utils/csv";
import { centavos, dinheiro } from "../Contas/accounts";

/** Centavos em decimal com vírgula, como as planilhas em pt-BR esperam. */
function decimalCsv(n: bigint) {
  const magnitude = n < 0n ? -n : n;
  const fracao = String(magnitude % 100n).padStart(2, "0");
  return `${n < 0n ? "-" : ""}${magnitude / 100n},${fracao}`;
}

function useRelatoriosState({ db }: { db: Ledger }) {
  const transactions = presentTransactions(db).filter(
    (t) => t.status === "concluída" && t.tipo !== "transferencia",
  );
  const years = Array.from(
    new Set([String(new Date().getFullYear()), ...transactions.map((t) => t.data.slice(0, 4))]),
  )
    .sort()
    .reverse();
  const currencies = Array.from(
    new Set(["BRL", "USD", "EUR", ...db.accounts.map((a) => a.moeda)]),
  );
  const [year, setYear] = useState(years[0]);
  const [currency, setCurrency] = useState("BRL");

  const filtered = transactions.filter(
    (t) => t.moeda === currency && t.data.startsWith(year + "-"),
  );
  const months = Array.from({ length: 12 }, (_, i) => ({
    name: new Date(2000, i, 1).toLocaleDateString("pt-BR", { month: "short" }),
    income: 0n,
    expense: 0n,
  }));
  for (const t of filtered) {
    const m = months[Number(t.data.slice(5, 7)) - 1];
    m[t.tipo === "receita" ? "income" : "expense"] += centavos(t.valorDecimal);
  }
  const income = months.reduce((s, m) => s + m.income, 0n);
  const expense = months.reduce((s, m) => s + m.expense, 0n);

  function exportarCsv() {
    const lines = [
      ["Mês", "Receitas", "Despesas", "Saldo", "Moeda"],
      ...months.map((m) => [
        m.name,
        ...[m.income, m.expense, m.income - m.expense].map(decimalCsv),
        currency,
      ]),
    ];
    baixarCsv(`relatorio-${year}-${currency}.csv`, lines);
  }

  return {
    year,
    setYear,
    years,
    currency,
    setCurrency,
    currencies,
    months,
    income,
    expense,
    taxaPoupanca: income
      ? (Number(((income - expense) * 10000n) / income) / 100).toLocaleString("pt-BR", {
          maximumFractionDigits: 1,
        }) + "%"
      : "—",
    vazio: !filtered.length,
    money: (c: bigint) => dinheiro(c, currency),
    exportarCsv,
  };
}

export const [RelatoriosProvider, useRelatorios] = createViewContext(
  "Relatorios",
  useRelatoriosState,
);
