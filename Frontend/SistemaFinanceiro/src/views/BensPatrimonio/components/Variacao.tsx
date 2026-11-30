import { Box } from "@mui/material";
import NorthEastRoundedIcon from "@mui/icons-material/NorthEastRounded";
import SouthEastRoundedIcon from "@mui/icons-material/SouthEastRounded";
import EastRoundedIcon from "@mui/icons-material/EastRounded";

export default function Variacao({ valor }: { valor: number }) {
  if (!Number.isFinite(valor)) return <span aria-label="Sem base de comparação">—</span>;
  const Icon =
    valor > 0 ? NorthEastRoundedIcon : valor < 0 ? SouthEastRoundedIcon : EastRoundedIcon;
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.5,
        color: valor > 0 ? "#21A366" : valor < 0 ? "#E5535E" : "text.secondary",
        fontSize: 12,
      }}
    >
      <Icon sx={{ fontSize: 14 }} />
      {valor > 0 ? "+" : ""}
      {valor.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
    </Box>
  );
}
