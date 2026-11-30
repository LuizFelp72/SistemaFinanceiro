import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { useTransacoes } from "../context";
import { CORES, estiloCabecalho } from "../styles";
import LinhaTransacao from "./LinhaTransacao";

export default function Tabela() {
  const { transacoes, loading } = useTransacoes();
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={estiloCabecalho}>Data</TableCell>
            <TableCell sx={estiloCabecalho}>Descrição</TableCell>
            <TableCell sx={estiloCabecalho}>Categoria</TableCell>
            <TableCell sx={estiloCabecalho}>Tipo</TableCell>
            <TableCell sx={estiloCabecalho} align="right">
              Valor
            </TableCell>
            <TableCell sx={estiloCabecalho}>Status</TableCell>
            <TableCell sx={estiloCabecalho}>Conta</TableCell>
            <TableCell sx={estiloCabecalho} align="right">
              Ações
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {transacoes.map((t) => (
            <LinhaTransacao key={t.id} transacao={t} />
          ))}
          {!loading && transacoes.length === 0 && (
            <TableRow>
              <TableCell colSpan={8} align="center" sx={{ py: 4, color: CORES.texto }}>
                Nenhuma transação encontrada.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
