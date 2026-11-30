import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import MoneyField from "../../../components/MoneyField";
import { useOrcamentos } from "../context";

export default function FormDialog() {
  const { editing, busy, error, categories, currency, save, fecharEdicao } =
    useOrcamentos();
  if (!editing) return null;
  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={busy ? undefined : fecharEdicao}
      aria-labelledby="budget-title"
    >
      <form onSubmit={save}>
        <DialogTitle id="budget-title">Limite mensal</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              select
              name="categoria"
              required
              label="Categoria"
              defaultValue={editing.category}
            >
              {categories.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.nome}
                </MenuItem>
              ))}
            </TextField>
            <MoneyField
              required
              label={`Limite em ${currency}`}
              name="valor"
              currency={currency}
              defaultValue={editing.amount}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={fecharEdicao}>Cancelar</Button>
          <Button type="submit" disabled={busy} variant="contained">
            Salvar orçamento
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
