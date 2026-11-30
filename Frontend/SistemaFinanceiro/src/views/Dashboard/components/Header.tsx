import { Box, MenuItem, TextField, Typography } from "@mui/material";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import { formatarData } from "../../../utils/financeiro";
import { useDashboard } from "../context";
import { dataLocal } from "../dashboard.utils";

const estiloSelect = { fontSize: 12, bgcolor: "#fff" };

export default function Header() {
  const { moeda, setMoeda, moedas, meses, mesInicial, periodo, setPeriodo, limites } =
    useDashboard();
  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 2,
        mb: 0.5,
      }}
    >
      <Box>
        <Typography
          component="h1"
          variant="h5"
          sx={{ fontSize: 23, letterSpacing: "-.5px", mb: 0.5 }}
        >
          Dashboard
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
          Visão geral das suas finanças em {moeda}
        </Typography>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
        <TextField
          select
          size="small"
          label="Moeda"
          value={moeda}
          onChange={(event) => setMoeda(event.target.value)}
          sx={{ minWidth: 96, "& .MuiInputBase-root": estiloSelect }}
        >
          {moedas.map((m) => (
            <MenuItem key={m} value={m} sx={{ fontSize: 13 }}>
              {m}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          size="small"
          label="Período"
          value={periodo}
          onChange={(event) => setPeriodo(event.target.value)}
          sx={{ minWidth: 175, "& .MuiInputBase-root": estiloSelect }}
        >
          {meses.map((mes) => (
            <MenuItem key={mes} value={mes} sx={{ fontSize: 13, textTransform: "capitalize" }}>
              {dataLocal(`${mes}-01`).toLocaleDateString("pt-BR", {
                month: "long",
                year: "numeric",
              })}
            </MenuItem>
          ))}
          {meses.length === 0 && <MenuItem value={mesInicial}>Mês atual</MenuItem>}
          <MenuItem value="todos" sx={{ fontSize: 13 }}>
            Todo o período
          </MenuItem>
        </TextField>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "text.secondary" }}>
          <CalendarMonthOutlinedIcon sx={{ fontSize: 16 }} />
          <Typography sx={{ fontSize: 11 }}>
            {formatarData(limites.inicio)} — {formatarData(limites.fim)}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
