import { Button, LinearProgress, Paper, Stack, Typography } from "@mui/material";
import { centavos, dinheiro } from "../../Contas/accounts";
import { useOrcamentos, type Limit } from "../context";

export default function CartaoOrcamento({ limit }: { limit: Limit }) {
  const { categories, currency, abrirEdicao, abrirExclusao } = useOrcamentos();
  const used = centavos(limit.spent);
  const ratio = Number((used * 10000n) / centavos(limit.amount)) / 10000;

  return (
    <Paper sx={{ p: 2.5 }}>
      <Typography component="h2" variant="h6">
        {categories.find((c) => c.id === limit.category)?.nome ?? "Categoria removida"}
      </Typography>
      <Typography>
        {dinheiro(used, currency)} de {dinheiro(centavos(limit.amount), currency)}
      </Typography>
      <LinearProgress
        aria-label="Percentual do orçamento utilizado"
        color={ratio >= 1 ? "error" : "primary"}
        variant="determinate"
        value={Math.min(100, ratio * 100)}
        sx={{ my: 1.5 }}
      />
      <Typography variant="caption">{Math.round(ratio * 100)}% utilizado</Typography>
      <Stack direction="row">
        <Button onClick={() => abrirEdicao(limit)}>Editar</Button>
        <Button color="error" onClick={() => abrirExclusao(limit)}>
          Excluir
        </Button>
      </Stack>
    </Paper>
  );
}
