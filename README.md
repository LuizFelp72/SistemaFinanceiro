# SistemaFinanceiro

Sistema financeiro pessoal (**Nuvra**) feito com React e Node.js para a matéria de desenvolvimento web.

Permite cadastrar contas, transações, categorias, métodos de pagamento, bens, metas e orçamentos,
acompanhar o Dashboard e exportar relatórios (CSV e impressão/PDF).

| Parte | Tecnologias | Pasta |
| --- | --- | --- |
| Frontend | React 19, TypeScript, Vite, MUI, ECharts | `Frontend/SistemaFinanceiro` |
| API | Node.js, Express 5, JWT | `Backend` |
| Banco | PostgreSQL 17 | migrações em `Backend/migrations` |

## Como rodar o projeto

O projeto roda inteiro com Docker. Os comandos funcionam no PowerShell e no Bash.

```bash
git clone https://github.com/LuizFelp72/SistemaFinanceiro.git
cd SistemaFinanceiro
```

Requer apenas Docker com Docker Compose (no Windows, o Docker Desktop aberto). Na raiz do projeto:

```bash
cp .env.example .env     # troque JWT_SECRET por um texto aleatório com 32 caracteres ou mais
docker compose up -d --build --wait
```

Abra **http://localhost** e clique em **Criar cadastro**. Não existe usuário pré-cadastrado.

| Serviço | Função | Acesso |
| --- | --- | --- |
| `postgres` | Banco PostgreSQL 17 (dados no volume `postgres_data`) | `localhost:5432` |
| `backend` | API Node. Aplica as migrações e inicia | interno (porta 3000) |
| `nginx` | Serve o frontend compilado e encaminha `/api` à API | `http://localhost` (`HTTP_PORT`) |

Para testar a API, abra `http://localhost/api/v1/health`. A resposta esperada é `{"status":"ok"}`.

```bash
docker compose logs -f backend   # acompanhar migrações e requisições
docker compose up -d --build     # reconstruir depois de alterar o código
docker compose down              # parar preservando os dados (use -v para apagar o volume)
```

Se a porta 80 ou a 5432 já estiver em uso, altere `HTTP_PORT` ou `POSTGRES_PORT` no `.env`. Ao mudar
`HTTP_PORT`, ajuste também `APP_URL` (por exemplo, `http://localhost:8080`). As credenciais do Postgres
só valem para um volume novo.

## Primeiro uso

Para que o Dashboard e os relatórios mostrem dados, cadastre nesta ordem:

1. Uma **conta** (obrigatória para lançar transações)
2. **Categorias** de receita e de despesa
3. **Métodos de pagamento** (opcional)
4. **Transações**
5. **Orçamentos** (exigem categoria de despesa), **metas** e **bens**

## Recuperação de senha por e-mail (opcional)

Preencha `SMTP_URL`, `MAIL_FROM` e `APP_URL` no `.env` da raiz e rode `docker compose up -d`
novamente. Sem essas variáveis, o restante do sistema funciona e a tela de recuperação informa que o envio
está indisponível.

## Testes e verificações

Para rodar as verificações é preciso ter o Node.js (20.19+ na linha 20, 22.13+ na linha 22, ou 24+) e
executar `npm ci` em cada pasta antes.

Frontend, em `Frontend/SistemaFinanceiro`:

```bash
npm run lint
npm run build
```

API, em `Backend`:

```bash
npm test                  # testes de validação, sem banco
npm run test:integration  # exige TEST_DATABASE_URL apontando para um banco exclusivo de testes
```

Com os contêineres no ar, crie o banco de testes na raiz do projeto:

```bash
docker compose exec postgres createdb -U postgres financeiro_test
```

Depois, defina a variável antes do comando.

```powershell
# PowerShell
$env:TEST_DATABASE_URL = "postgresql://postgres:postgres@localhost:5432/financeiro_test"
```

```bash
# Bash
export TEST_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/financeiro_test
```

## Problemas comuns

| Sintoma | Causa provável |
| --- | --- |
| "Autenticação não configurada." | `JWT_SECRET` ausente no `.env` da raiz |
| "Erro interno do servidor." ao cadastrar ou entrar | Banco desligado ou migrações não aplicadas; veja `docker compose logs backend` |
| "O serviço está indisponível" no frontend | O contêiner `backend` não está no ar; veja `docker compose ps` |
| "Aguarde alguns minutos antes de tentar novamente." | Limite de tentativas de login ou recuperação; aguarde 15 minutos ou rode `docker compose restart backend` |

## Documentação

- [API: endpoints, validações e regras](Backend/README.md)
- [Diagnóstico de interface e histórico de validação](docs/diagnostico-ui.md)
