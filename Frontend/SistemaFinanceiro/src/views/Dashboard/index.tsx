import FinanceData from "../../components/FinanceData";
import { DashboardProvider, useDashboard } from "./context";
import CategoryDistribution from "./components/CategoryDistribution";
import FinancialEvolution from "./components/FinancialEvolution";
import Header from "./components/Header";
import IncomeExpenses from "./components/IncomeExpenses";
import Indicators from "./components/Indicators";
import RecentTransactions from "./components/RecentTransactions";
import SummaryCards from "./components/SummaryCards";
import { ChartGrid, DashboardContainer, DetailGrid } from "./styles";

function Conteudo() {
  const { moeda, pontos, semMovimentos, resumo, dias, noPeriodo } = useDashboard();
  return (
    <DashboardContainer>
      <Header />
      <SummaryCards />
      <ChartGrid>
        <FinancialEvolution pontos={pontos} empty={semMovimentos} currency={moeda} />
        <IncomeExpenses receitas={resumo.receitas} despesas={resumo.despesas} currency={moeda} />
        <Indicators
          receitas={resumo.receitas}
          despesas={resumo.despesas}
          dias={dias}
          maiorDespesa={resumo.maiorDespesa}
          currency={moeda}
        />
      </ChartGrid>
      <DetailGrid>
        <RecentTransactions transacoes={noPeriodo} currency={moeda} />
        <CategoryDistribution categorias={resumo.categorias} currency={moeda} />
      </DetailGrid>
    </DashboardContainer>
  );
}

export default function Dashboard() {
  return (
    <FinanceData resources="accounts transactions categories assets">
      {(db) => (
        <DashboardProvider db={db}>
          <Conteudo />
        </DashboardProvider>
      )}
    </FinanceData>
  );
}
