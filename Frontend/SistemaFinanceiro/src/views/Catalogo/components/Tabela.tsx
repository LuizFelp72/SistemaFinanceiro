import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { label } from "../../../services/finance";
import { useCatalogo } from "../context";
import Acoes from "./Acoes";

export default function Tabela() {
  const { resource, title, filtered, counts } = useCatalogo();
  const categorias = resource === "categories";
  return (
    <TableContainer>
      <Table aria-label={title}>
        <TableHead>
          <TableRow>
            {[
              "Nome",
              "Tipo",
              categorias ? "Lançamentos" : "Situação",
              "Ações",
            ].map((h) => (
              <TableCell key={h}>{h}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {filtered.map((r) => (
            <TableRow key={r.id}>
              <TableCell>{r.nome}</TableCell>
              <TableCell>{label(r.tipo)}</TableCell>
              <TableCell>
                {categorias
                  ? (counts.get(r.id) ?? 0)
                  : r.ativo === "true"
                    ? "Ativo"
                    : "Inativo"}
              </TableCell>
              <TableCell>
                <Acoes row={r} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
