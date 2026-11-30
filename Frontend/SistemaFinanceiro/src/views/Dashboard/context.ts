import { useMemo, useState } from "react";
import { presentTransactions, type Ledger } from "../../services/finance";
import { createViewContext } from "../../utils/createViewContext";
import { centavos } from "../Contas/accounts";
import {
  dataISO,
  limitesDoMes,
  montarEvolucao,
  quantidadeDias,
  resumirTransacoes,
} from "./dashboard.utils";

function useDashboardState({ db }: { db: Ledger }) {
  const moedas = useMemo(
    () =>
      Array.from(
        new Set([
          "BRL",
          "USD",
          "EUR",
          ...db.accounts.map((a) => a.moeda),
          ...db.assets.map((a) => a.moeda || "BRL"),
        ]),
      ),
    [db],
  );
  const [moeda, setMoeda] = useState("BRL");
  const transacoes = useMemo(
    () =>
      presentTransactions(db).flatMap((t) =>
        t.moeda === moeda && t.tipo !== "transferencia"
          ? [{ ...t, tipo: t.tipo }]
          : [],
      ),
    [db, moeda],
  );
  const inicial = db.accounts
    .filter((a) => a.moeda === moeda)
    .reduce((n, a) => n + centavos(a.saldo_inicial), 0n);
  const patrimonio = db.assets
    .filter((a) => (a.moeda || "BRL") === moeda)
    .reduce((n, a) => n + centavos(a.valor_atual), 0n);

  const meses = [...new Set(transacoes.map((t) => t.data.slice(0, 7)))]
    .sort()
    .reverse();
  const mesInicial = meses[0] ?? dataISO(new Date()).slice(0, 7);
  const [periodo, setPeriodo] = useState(mesInicial);
  const periodoAtual =
    periodo === "todos" || meses.includes(periodo) ? periodo : mesInicial;
  const datas = transacoes.map((t) => t.data).sort();
  const hoje = dataISO(new Date());
  const limites =
    periodoAtual === "todos"
      ? {
          inicio: datas[0] ?? limitesDoMes(mesInicial).inicio,
          fim: [datas.at(-1) ?? hoje, hoje].sort().at(-1)!,
        }
      : limitesDoMes(periodoAtual);

  const noPeriodo = transacoes.filter(
    (t) => t.data >= limites.inicio && t.data <= limites.fim,
  );
  const consideradas = transacoes.filter((t) => t.status === "concluída");
  const movimentos = consideradas.filter(
    (t) => t.data >= limites.inicio && t.data <= limites.fim,
  );
  const resumo = resumirTransacoes(movimentos);
  const anteriores = resumirTransacoes(
    consideradas.filter((t) => t.data < limites.inicio),
  );
  const saldoInicial = inicial + anteriores.saldoCentavos;
  const saldoTotal = saldoInicial + resumo.saldoCentavos;

  return {
    moeda,
    setMoeda,
    moedas,
    meses,
    mesInicial,
    periodo: periodoAtual,
    setPeriodo,
    limites,
    dias: quantidadeDias(limites.inicio, limites.fim),
    noPeriodo,
    semMovimentos: movimentos.length === 0,
    resumo,
    saldoTotal,
    patrimonioLiquido: saldoTotal + patrimonio,
    pontos: montarEvolucao(
      movimentos,
      limites.inicio,
      limites.fim,
      saldoInicial,
    ),
  };
}

export const [DashboardProvider, useDashboard] = createViewContext(
  "Dashboard",
  useDashboardState,
);
