import { Box, Button, Snackbar, Stack, Typography } from "@mui/material";
import Add from "@mui/icons-material/Add";
import { ContasProvider, useContas } from "./context";
import AccountDialog from "./components/AccountDialog";
import ExtratoDialog from "./components/ExtratoDialog";
import ListaContas from "./components/ListaContas";
import TransferirDialog from "./components/TransferirDialog";

function Conteudo() {
  const { action, setAction, movimento, setMovimento, destinos, saved, notice, fecharAviso } =
    useContas();
  return (
    <Stack spacing={3}>
      <Stack
        component="header"
        direction={{ xs: "column", sm: "row" }}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "start", sm: "center" },
          gap: 1.5,
        }}
      >
        <Box>
          <Typography component="h1" variant="h5">
            Contas
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Gerencie suas contas financeiras
          </Typography>
        </Box>
        <Button
          aria-label="Nova conta"
          variant="contained"
          startIcon={<Add />}
          onClick={() => setAction({ mode: "new" })}
        >
          Nova conta
        </Button>
      </Stack>
      <ListaContas />
      {movimento?.mode === "extrato" && (
        <ExtratoDialog conta={movimento.conta} close={() => setMovimento(null)} />
      )}
      {movimento?.mode === "transferir" && (
        <TransferirDialog
          origem={movimento.conta}
          destinos={destinos(movimento.conta)}
          close={() => setMovimento(null)}
          saved={saved}
        />
      )}
      {action && <AccountDialog action={action} close={() => setAction(null)} saved={saved} />}
      <Snackbar open={!!notice} message={notice} autoHideDuration={3500} onClose={fecharAviso} />
    </Stack>
  );
}

export default function Contas() {
  return (
    <ContasProvider>
      <Conteudo />
    </ContasProvider>
  );
}
