import FinanceData from "../../components/FinanceData";
import FinanceEditor from "../../components/FinanceEditor";
import { PatrimonioProvider, usePatrimonio } from "./context";
import Cabecalho from "./components/Cabecalho";
import DetalheDialog from "./components/DetalheDialog";
import Filtros from "./components/Filtros";
import Resumo from "./components/Resumo";
import Tabela from "./components/Tabela";
import { Card, Container } from "./styles";

function Conteudo() {
  const { db, action, fecharAcao, aoSalvar } = usePatrimonio();
  return (
    <Container>
      <Cabecalho />
      <Resumo />
      <Card>
        <Filtros />
        <Tabela />
      </Card>
      {action && (
        <FinanceEditor
          resource="assets"
          db={db}
          action={action}
          close={fecharAcao}
          saved={aoSalvar}
        />
      )}
      <DetalheDialog />
    </Container>
  );
}

export default function BensPatrimonio() {
  return (
    <FinanceData resources="assets">
      {(db, reload) => (
        <PatrimonioProvider db={db} reload={reload}>
          <Conteudo />
        </PatrimonioProvider>
      )}
    </FinanceData>
  );
}
