import {
  Alert,
  Box,
  Button,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";
import { useContas } from "../context";
import { grid } from "../styles";
import CartaoConta from "./CartaoConta";
import Resumo from "./Resumo";

export default function ListaContas() {
  const { contas, error, reload } = useContas();

  if (error)
    return (
      <Alert
        severity="error"
        action={<Button onClick={reload}>Tentar novamente</Button>}
      >
        {error}
      </Alert>
    );
  if (contas === null) return <LinearProgress aria-label="Carregando contas" />;
  if (!contas.length)
    return (
      <Paper sx={{ p: 4 }}>
        <Typography component="h2" variant="h6">
          Nenhuma conta cadastrada
        </Typography>
        <Typography color="text.secondary">
          Cadastre sua primeira conta para acompanhar o saldo.
        </Typography>
      </Paper>
    );
  return (
    <>
      <Resumo />
      <Box sx={grid}>
        {contas.map((conta) => (
          <CartaoConta key={conta.id} conta={conta} />
        ))}
      </Box>
    </>
  );
}
