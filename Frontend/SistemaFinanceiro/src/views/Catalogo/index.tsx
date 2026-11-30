import { Button, Paper, Stack, TextField, Typography } from "@mui/material";
import FinanceData from "../../components/FinanceData";
import FinanceEditor from "../../components/FinanceEditor";
import { Metrics, PageHeader } from "../../components/FinancePage";
import { CatalogoProvider, useCatalogo, type Catalog } from "./context";
import ListaMetas from "./components/ListaMetas";
import Tabela from "./components/Tabela";

function Conteudo() {
  const {
    resource,
    db,
    title,
    subtitle,
    cta,
    total,
    filtered,
    metrics,
    query,
    setQuery,
    action,
    abrirCriacao,
    fecharAcao,
    aoSalvar,
  } = useCatalogo();
  return (
    <Stack spacing={3}>
      <PageHeader title={title} subtitle={subtitle}>
        <Button variant="contained" onClick={abrirCriacao}>
          {cta}
        </Button>
      </PageHeader>
      <Metrics items={metrics} />
      <Paper sx={{ p: 2.5 }}>
        <TextField
          size="small"
          label={`Buscar em ${title.toLowerCase()}`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ mb: 2 }}
        />
        {!filtered.length ? (
          <Typography sx={{ py: 3 }} color="text.secondary">
            {total
              ? "Nenhum resultado para a busca."
              : "Nenhum registro cadastrado."}
          </Typography>
        ) : resource === "goals" ? (
          <ListaMetas />
        ) : (
          <Tabela />
        )}
      </Paper>
      {action && (
        <FinanceEditor
          resource={resource}
          db={db}
          action={action}
          close={fecharAcao}
          saved={aoSalvar}
        />
      )}
    </Stack>
  );
}

export default function Catalogo({ resource }: { resource: Catalog }) {
  return (
    <FinanceData
      key={resource}
      resources={
        resource === "categories" ? "categories transactions" : resource
      }
    >
      {(db, reload) => (
        <CatalogoProvider resource={resource} db={db} reload={reload}>
          <Conteudo />
        </CatalogoProvider>
      )}
    </FinanceData>
  );
}
