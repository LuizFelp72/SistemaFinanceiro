import { Alert, Box, Button, LinearProgress, Paper } from "@mui/material";
import FinanceData from "../../components/FinanceData";
import FinanceEditor from "../../components/FinanceEditor";
import { TransacoesProvider, useTransacoes } from "./context";
import Cabecalho from "./components/Cabecalho";
import DetalheDialog from "./components/DetalheDialog";
import Filtros from "./components/Filtros";
import Rodape from "./components/Rodape";
import Tabela from "./components/Tabela";
import { CORES } from "./styles";

function Conteudo() {
  const { db, loading, error, recarregar, action, fecharAcao, aoSalvar } = useTransacoes();
  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <Cabecalho />
      <Paper elevation={0} sx={{ borderRadius: 3, border: `1px solid ${CORES.borda}`, p: 2 }}>
        <Filtros />
        {loading && <LinearProgress aria-label="Carregando transações" sx={{ mb: 1 }} />}
        {error && (
          <Alert
            severity="error"
            sx={{ mb: 2 }}
            action={<Button onClick={recarregar}>Tentar novamente</Button>}
          >
            {error}
          </Alert>
        )}
        <Tabela />
        <Rodape />
      </Paper>
      {action && (
        <FinanceEditor
          resource="transactions"
          db={db}
          action={action}
          close={fecharAcao}
          saved={aoSalvar}
        />
      )}
      <DetalheDialog />
    </Box>
  );
}

export default function Transacoes() {
  return (
    <FinanceData resources="accounts categories payment-methods">
      {(db, reload) => (
        <TransacoesProvider db={db} reloadRefs={reload}>
          <Conteudo />
        </TransacoesProvider>
      )}
    </FinanceData>
  );
}
