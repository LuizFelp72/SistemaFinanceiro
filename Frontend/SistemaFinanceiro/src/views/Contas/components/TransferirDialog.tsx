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
import type { Conta } from "../accounts";
import { useTransferencia } from "../useTransferencia";

interface Props {
  origem: Conta;
  destinos: Conta[];
  close(): void;
  saved(message: string): void;
}

export default function TransferirDialog({
  origem,
  destinos,
  close,
  saved,
}: Props) {
  const { busy, error, submit } = useTransferencia(origem, saved);
  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={busy ? undefined : close}
      aria-labelledby="transfer-title"
    >
      <form onSubmit={submit}>
        <DialogTitle id="transfer-title">
          Transferir de {origem.nome}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              select
              label="Conta de destino"
              name="destino"
              required
              defaultValue=""
            >
              {destinos.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.nome}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label={`Valor em ${origem.moeda}`}
              name="valor"
              required
              slotProps={{
                htmlInput: {
                  inputMode: "decimal",
                  pattern: "[0-9]{1,13}([.,][0-9]{1,2})?",
                },
              }}
            />
            <TextField
              type="date"
              label="Data"
              name="data"
              required
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              label="Descrição"
              name="descricao"
              required
              defaultValue="Transferência entre contas"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button disabled={busy} onClick={close}>
            Cancelar
          </Button>
          <Button type="submit" disabled={busy} variant="contained">
            {busy ? "Transferindo…" : "Confirmar transferência"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
