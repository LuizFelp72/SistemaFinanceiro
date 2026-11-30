import { Link } from "react-router-dom";
import { Box, Button, Paper, Typography } from "@mui/material";
import { useOrcamentos } from "../context";
import CartaoOrcamento from "./CartaoOrcamento";

export default function ListaOrcamentos() {
  const { shown, categories } = useOrcamentos();
  return (
    <>
      {!shown.length && (
        <Paper sx={{ p: 3 }}>
          <Typography component="h2" variant="h6">
            Nenhum orçamento neste mês
          </Typography>
          <Typography color="text.secondary" sx={{ mb: categories.length ? 0 : 2 }}>
            {categories.length
              ? "Defina um limite para acompanhar uma categoria."
              : "Cadastre uma categoria de despesa para criar seu primeiro orçamento."}
          </Typography>
          {!categories.length && (
            <Button component={Link} to="/categorias" variant="outlined">
              Ir para Categorias
            </Button>
          )}
        </Paper>
      )}
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
        {shown.map((l) => (
          <CartaoOrcamento key={l.id} limit={l} />
        ))}
      </Box>
    </>
  );
}
