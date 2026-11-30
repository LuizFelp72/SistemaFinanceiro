import { Box, Button, MenuItem, TextField, Tooltip, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { usePatrimonio } from "../context";

export default function Cabecalho() {
  const { moeda, setMoeda, moedas, abrirCriacao } = usePatrimonio();
  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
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
          Bens / Patrimônio
        </Typography>
        <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
          Gerencie seus bens e ativos ({moeda})
        </Typography>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <TextField
          select
          size="small"
          label="Moeda"
          value={moeda}
          onChange={(e) => setMoeda(e.target.value)}
          sx={{ minWidth: 96, "& .MuiInputBase-root": { fontSize: 12, bgcolor: "#fff" } }}
        >
          {moedas.map((m) => (
            <MenuItem key={m} value={m} sx={{ fontSize: 13 }}>
              {m}
            </MenuItem>
          ))}
        </TextField>
        <Tooltip title="Cadastrar bem">
          <span>
            <Button
              onClick={abrirCriacao}
              variant="contained"
              startIcon={<AddRoundedIcon />}
              size="small"
            >
              Novo bem
            </Button>
          </span>
        </Tooltip>
      </Box>
    </Box>
  );
}
