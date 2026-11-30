import { Link } from "react-router-dom";
import { Alert, Button, Stack, Typography } from "@mui/material";
import FinanceData from "../../components/FinanceData";
import { Metrics, PageHeader } from "../../components/FinancePage";
import { dinheiro } from "../Contas/accounts";
import { OrcamentosProvider, useOrcamentos } from "./context";
import ExcluirDialog from "./components/ExcluirDialog";
import Filtros from "./components/Filtros";
import FormDialog from "./components/FormDialog";
import ListaOrcamentos from "./components/ListaOrcamentos";

function Conteudo() {
  const { month, currency, categories, planned, spent, noLimite, abrirCriacao } = useOrcamentos();
  return (
    <Stack spacing={3}>
      <PageHeader title="Orçamentos" subtitle="Controle seus gastos por categoria">
        <Button variant="contained" disabled={!month || !categories.length} onClick={abrirCriacao}>
          Novo orçamento
        </Button>
      </PageHeader>
      {!categories.length && (
        <Alert
          severity="info"
          action={
            <Button component={Link} to="/categorias" color="inherit" size="small">
              Criar categoria
            </Button>
          }
        >
          Para cadastrar um orçamento, crie primeiro pelo menos uma categoria do tipo Despesa.
        </Alert>
      )}
      <Typography variant="body2" color="text.secondary">
        Os gastos consideram despesas concluídas na moeda selecionada.
      </Typography>
      <Filtros />
      <Metrics
        items={[
          ["Total orçado", dinheiro(planned, currency)],
          ["Gasto nas categorias orçadas", dinheiro(spent, currency)],
          ["Disponível", dinheiro(planned - spent, currency)],
          ["No limite", noLimite],
        ]}
      />
      <ListaOrcamentos />
      <FormDialog />
      <ExcluirDialog />
    </Stack>
  );
}

export default function Orcamentos() {
  return (
    <FinanceData resources="budgets accounts categories">
      {(db, reload) => (
        <OrcamentosProvider db={db} reload={reload}>
          <Conteudo />
        </OrcamentosProvider>
      )}
    </FinanceData>
  );
}
