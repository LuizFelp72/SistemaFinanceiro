import { Box, Button, InputAdornment, MenuItem, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FilterListOutlinedIcon from "@mui/icons-material/FilterListOutlined";
import { useTransacoes } from "../context";
import { CORES } from "../styles";

export default function Filtros() {
  const { db, filtros } = useTransacoes();
  return (
    <>
      <TextField
        size="small"
        fullWidth
        label="Buscar transações"
        value={filtros.busca}
        onChange={(evento) => filtros.setBusca(evento.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" sx={{ color: CORES.texto }} />
              </InputAdornment>
            ),
          },
        }}
        sx={{ mb: 2 }}
      />

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 2 }}>
        <TextField
          select
          size="small"
          label="Conta"
          value={filtros.conta}
          onChange={(evento) => filtros.setConta(evento.target.value)}
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="todas">Todas as contas</MenuItem>
          {db.accounts.map((conta) => (
            <MenuItem key={conta.id} value={conta.id}>
              {conta.nome}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          size="small"
          label="Tipo"
          value={filtros.tipo}
          onChange={(evento) => filtros.setTipo(evento.target.value)}
          sx={{ minWidth: 140 }}
        >
          <MenuItem value="todos">Todos os tipos</MenuItem>
          <MenuItem value="receita">Receita</MenuItem>
          <MenuItem value="despesa">Despesa</MenuItem>
          <MenuItem value="transferencia">Transferência</MenuItem>
        </TextField>

        <TextField
          select
          size="small"
          label="Categoria"
          value={filtros.categoria}
          onChange={(evento) => filtros.setCategoria(evento.target.value)}
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="todas">Todas categorias</MenuItem>
          {db.categories.map((categoria) => (
            <MenuItem key={categoria.id} value={categoria.id}>
              {categoria.nome}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          size="small"
          label="De"
          type="date"
          value={filtros.de}
          onChange={(e) => filtros.setDe(e.target.value)}
          slotProps={{
            inputLabel: { shrink: true },
            htmlInput: { max: filtros.ate || undefined },
          }}
        />
        <TextField
          size="small"
          label="Até"
          type="date"
          value={filtros.ate}
          error={filtros.datasInvalidas}
          helperText={
            filtros.datasInvalidas ? "O fim deve ser igual ou posterior ao início." : undefined
          }
          onChange={(e) => filtros.setAte(e.target.value)}
          slotProps={{
            inputLabel: { shrink: true },
            htmlInput: { min: filtros.de || undefined },
          }}
        />
        <Button
          disabled={!filtros.ativos}
          onClick={filtros.limpar}
          variant="outlined"
          aria-label="Limpar filtros"
          startIcon={<FilterListOutlinedIcon />}
          sx={{ textTransform: "none", borderColor: CORES.borda, color: CORES.texto }}
        >
          Limpar filtros
        </Button>
      </Box>
    </>
  );
}
