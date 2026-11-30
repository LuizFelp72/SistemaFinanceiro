import { Box, InputAdornment, Tab, Tabs, TextField } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import type { CategoriaBem } from "../../../services/bens/bens.types";
import { usePatrimonio } from "../context";

export default function Filtros() {
  const { categoria, setCategoria, busca, setBusca } = usePatrimonio();
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        flexWrap: "wrap",
        mb: 2.5,
      }}
    >
      <Tabs
        value={categoria}
        onChange={(_, value: CategoriaBem | "todos") => setCategoria(value)}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="Categorias dos bens"
        sx={{
          minHeight: 34,
          maxWidth: "100%",
          "& .MuiTabs-indicator": { display: "none" },
          "& .MuiTabs-list": { gap: 0.75 },
          "& .MuiTab-root": {
            minHeight: 34,
            minWidth: 0,
            px: 1.75,
            py: 0.75,
            fontSize: 12,
            textTransform: "none",
            border: "1px solid #EAECF0",
            borderRadius: 5,
            color: "text.secondary",
          },
          "& .Mui-selected": { color: "#7057F0", borderColor: "#CFC5FF", bgcolor: "#F8F6FF" },
        }}
      >
        <Tab label="Todos" value="todos" />
        <Tab label="Imóveis" value="Imóveis" />
        <Tab label="Veículos" value="Veículos" />
        <Tab label="Investimentos" value="Investimentos" />
        <Tab label="Outros" value="Outros" />
      </Tabs>
      <TextField
        size="small"
        value={busca}
        onChange={(event) => setBusca(event.target.value)}
        placeholder="Buscar bem..."
        slotProps={{
          htmlInput: { "aria-label": "Buscar bem" },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon sx={{ fontSize: 17 }} />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          width: { xs: "100%", sm: 210 },
          "& .MuiInputBase-root": { fontSize: 12, bgcolor: "#fff" },
        }}
      />
    </Box>
  );
}
