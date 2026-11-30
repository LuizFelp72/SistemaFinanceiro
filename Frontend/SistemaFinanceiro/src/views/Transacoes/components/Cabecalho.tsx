import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useTransacoes } from "../context";
import { CORES } from "../styles";

export default function Cabecalho() {
  const { abrirCriacao } = useTransacoes();
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        flexWrap: "wrap",
        gap: 2,
        mb: 3,
      }}
    >
      <Box>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 700 }}>
          Transações
        </Typography>
        <Typography sx={{ color: CORES.texto, fontSize: 14 }}>
          Gerencie todas as suas transações financeiras
        </Typography>
      </Box>
      <Button
        variant="contained"
        onClick={abrirCriacao}
        startIcon={<AddIcon />}
        sx={{
          bgcolor: CORES.primaria,
          "&:hover": { bgcolor: CORES.primariaHover },
          borderRadius: 2,
          textTransform: "none",
          fontWeight: 600,
        }}
      >
        Nova transação
      </Button>
    </Box>
  );
}
