import { Alert, Button, Dialog, DialogActions, DialogTitle } from "@mui/material";
import { useOrcamentos } from "../context";

export default function ExcluirDialog() {
  const { deleting, busy, error, excluir, fecharExclusao } = useOrcamentos();
  if (!deleting) return null;
  return (
    <Dialog open onClose={fecharExclusao} aria-labelledby="budget-delete">
      <DialogTitle id="budget-delete">Excluir este limite mensal?</DialogTitle>
      {error && <Alert severity="error">{error}</Alert>}
      <DialogActions>
        <Button onClick={fecharExclusao}>Cancelar</Button>
        <Button color="error" disabled={busy} onClick={excluir}>
          Excluir
        </Button>
      </DialogActions>
    </Dialog>
  );
}
