import { Alert, Button, Stack, TextField } from "@mui/material";
import { useProfileForm } from "./useProfileForm";

export default function ProfileForm({
  password = false,
}: {
  password?: boolean;
}) {
  const { user, busy, error, success, submit } = useProfileForm(password);
  return (
    <Stack component="form" onSubmit={submit} spacing={2}>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      {password ? (
        <>
          <TextField
            label="Senha atual"
            name="senha_atual"
            type="password"
            autoComplete="current-password"
            required
          />
          <TextField
            label="Nova senha"
            name="nova_senha"
            type="password"
            autoComplete="new-password"
            required
            slotProps={{ htmlInput: { minLength: 8 } }}
          />
          <TextField
            label="Confirmar nova senha"
            name="confirmacao"
            type="password"
            autoComplete="new-password"
            required
          />
        </>
      ) : (
        <>
          <TextField
            label="Nome completo"
            name="nome"
            defaultValue={user?.nome}
            required
          />
          <TextField
            label="E-mail"
            name="email"
            type="email"
            defaultValue={user?.email}
            required
          />
        </>
      )}
      <Button
        type="submit"
        variant="contained"
        disabled={busy}
        sx={{ alignSelf: "start" }}
      >
        {busy ? "Salvando…" : password ? "Alterar senha" : "Salvar perfil"}
      </Button>
    </Stack>
  );
}
