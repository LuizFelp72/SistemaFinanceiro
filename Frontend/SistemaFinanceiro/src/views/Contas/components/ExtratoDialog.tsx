import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import { formatarData } from "../../../utils/financeiro";
import { centavos, dinheiro, type Conta } from "../accounts";
import { useExtrato } from "../useExtrato";

export default function ExtratoDialog({
  conta,
  close,
}: {
  conta: Conta;
  close(): void;
}) {
  const { page, result, error, go, tentarNovamente } = useExtrato(conta);
  return (
    <Dialog
      open
      fullWidth
      maxWidth="sm"
      onClose={close}
      aria-labelledby="statement-title"
    >
      <DialogTitle id="statement-title">Extrato · {conta.nome}</DialogTitle>
      <DialogContent>
        {error ? (
          <Alert
            severity="error"
            action={<Button onClick={tentarNovamente}>Tentar novamente</Button>}
          >
            {error}
          </Alert>
        ) : !result ? (
          <LinearProgress aria-label="Carregando extrato" />
        ) : !result.total ? (
          <Typography>Nenhuma movimentação nesta conta.</Typography>
        ) : (
          <>
            <List>
              {result.data.map((m) => {
                const debit =
                  m.tipo === "despesa" ||
                  (m.tipo === "transferencia" && m.conta_id === conta.id);
                return (
                  <ListItem
                    key={m.id}
                    disableGutters
                    divider
                    sx={{ gap: 2, flexWrap: "wrap" }}
                  >
                    <ListItemText
                      primary={m.descricao}
                      secondary={
                        formatarData(m.data) +
                        (m.status === "pendente" ? " · Pendente" : "")
                      }
                    />
                    <Typography color={debit ? "error.dark" : "success.dark"}>
                      {dinheiro(
                        centavos(m.valor) * (debit ? -1n : 1n),
                        conta.moeda,
                      )}
                    </Typography>
                  </ListItem>
                );
              })}
            </List>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Button disabled={page === 1} onClick={() => go(page - 1)}>
                Anterior
              </Button>
              <Button
                disabled={page * 10 >= result.total}
                onClick={() => go(page + 1)}
              >
                Próxima
              </Button>
            </Box>
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={close}>Fechar</Button>
      </DialogActions>
    </Dialog>
  );
}
