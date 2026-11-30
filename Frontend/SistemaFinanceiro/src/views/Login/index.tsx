import { Link } from "react-router-dom";
import { Button, Typography } from "@mui/material";
import LoginForm from "./components/LoginForm";
import LoginIllustration from "./components/LoginIllustration";
import { Container, LeftPanel, FormWrapper } from "./styles";
import { useLogin } from "./useLogin";

export default function Login() {
  const { error, creating, busy, submit, alternarModo } = useLogin();
  return (
    <Container>
      <LeftPanel>
        <FormWrapper>
          <Typography component="h1" variant="h4" gutterBottom>
            {creating ? "Crie sua conta" : "Faça seu login"}
          </Typography>
          <LoginForm
            key={String(creating)}
            creating={creating}
            onSubmit={submit}
            error={error}
          />
          <Button component={Link} to="/recuperar-senha">
            Esqueci minha senha
          </Button>
          <Button disabled={busy} onClick={alternarModo}>
            {creating ? "Voltar ao login" : "Criar cadastro"}
          </Button>
        </FormWrapper>
      </LeftPanel>
      <LoginIllustration />
    </Container>
  );
}
