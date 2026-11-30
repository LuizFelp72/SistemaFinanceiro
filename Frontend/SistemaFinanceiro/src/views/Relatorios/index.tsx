import { Button, Stack } from "@mui/material";
import FinanceData from "../../components/FinanceData";
import { Metrics, PageHeader } from "../../components/FinancePage";
import { RelatoriosProvider, useRelatorios } from "./context";
import EvolucaoMensal from "./components/EvolucaoMensal";
import Filtros from "./components/Filtros";
import TabelaMensal from "./components/TabelaMensal";

function Conteudo() {
  const { income, expense, taxaPoupanca, money, exportarCsv } = useRelatorios();
  return (
    <Stack spacing={3} className="financial-report">
      <PageHeader title="Relatórios" subtitle="Resultado anual por moeda e mês">
        <Stack direction="row" spacing={1} className="no-print">
          <Button variant="outlined" onClick={() => window.print()}>
            Imprimir / PDF
          </Button>
          <Button variant="contained" onClick={exportarCsv}>
            Exportar CSV
          </Button>
        </Stack>
      </PageHeader>
      <Filtros />
      <Metrics
        items={[
          ["Receitas", money(income)],
          ["Despesas", money(expense)],
          ["Saldo líquido", money(income - expense)],
          ["Taxa de poupança", taxaPoupanca],
        ]}
      />
      <EvolucaoMensal />
      <TabelaMensal />
    </Stack>
  );
}

export default function Relatorios() {
  return (
    <FinanceData resources="accounts categories transactions">
      {(db) => (
        <RelatoriosProvider db={db}>
          <Conteudo />
        </RelatoriosProvider>
      )}
    </FinanceData>
  );
}
