import { Box, Chip, LinearProgress, Typography } from "@mui/material";
import { label } from "../../../services/finance";
import { formatarData, formatarMoeda } from "../../../utils/financeiro";
import { useCatalogo } from "../context";
import Acoes from "./Acoes";

export default function ListaMetas() {
  const { filtered } = useCatalogo();
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
        gap: 2,
      }}
    >
      {filtered.map((r) => {
        const progress =
          (Number(r.valor_atual) / Number(r.valor_objetivo)) * 100;
        return (
          <Box
            key={r.id}
            sx={{ border: 1, borderColor: "divider", borderRadius: 2, p: 2 }}
          >
            <Typography component="h2" variant="h6">
              {r.nome}
            </Typography>
            <Chip size="small" label={label(r.status)} />
            <Typography sx={{ mt: 2 }}>
              {formatarMoeda(Number(r.valor_atual))} de{" "}
              {formatarMoeda(Number(r.valor_objetivo))}
            </Typography>
            <LinearProgress
              aria-label={r.nome}
              variant="determinate"
              value={Math.min(progress, 100)}
              sx={{ my: 1, borderRadius: 1, height: 6 }}
            />
            <Typography variant="caption">
              {Math.round(progress)}% · Prazo {formatarData(r.data_limite)}
            </Typography>
            <Acoes row={r} />
          </Box>
        );
      })}
    </Box>
  );
}
