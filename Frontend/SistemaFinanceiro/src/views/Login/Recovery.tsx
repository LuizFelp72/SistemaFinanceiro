import { Alert, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { useRecovery } from "./useRecovery";

export default function Recovery() {
  const { token, busy, error, success, submit } = useRecovery();
  return (
    <Paper sx={{ maxWidth: 440, mx: "auto", my: 6, p: 3 }}>
      <Stack component="form" onSubmit={submit} spacing={2}>
        <Typography component="h1" variant="h5">
          Recuperar acesso
        </Typography>
        {error && <Alert severity="error">{error}</Alert>}
        {success && <Alert severity="success">{success}</Alert>}
        {!success && (
          <>
            {token ? (
              <>
                <TextField
                  name="senha"
                  label="Nova senha"
                  type="password"
                  autoComplete="new-password"
                  required
                  slotProps={{ htmlInput: { minLength: 8 } }}
                />
                <TextField
                  name="confirmacao"
                  label="Confirmar senha"
                  type="password"
                  autoComplete="new-password"
                  required
                />
              </>
            ) : (
              <TextField name="email" label="E-mail" type="email" autoComplete="email" required />
            )}
            <Button disabled={busy} type="submit" variant="contained">
              {busy ? "Aguarde…" : token ? "Redefinir senha" : "Enviar instruções"}
            </Button>
          </>
        )}
        <Button component={Link} to="/login">
          Voltar ao login
        </Button>
      </Stack>
    </Paper>
  );
}
