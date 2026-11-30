import {
  IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip,
  Typography,
} from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { formatarData, formatarMoeda } from "../../../utils/financeiro";
import { usePatrimonio } from "../context";
import Variacao from "./Variacao";

export default function Tabela() {
  const { moeda, filtrados, setDetalhe, abrirAcao } = usePatrimonio();
  return (
    <>
      <TableContainer>
        <Table
          size="small"
          aria-label="Bens e patrimônio"
          sx={{
            minWidth: 700,
            "& .MuiTableCell-root": {
              px: 1.5,
              py: 2.1,
              borderColor: "#F2F4F7",
              fontSize: 13,
              whiteSpace: "nowrap",
            },
            "& .MuiTableCell-head": { fontSize: 11, color: "text.secondary", fontWeight: 600 },
            "& .MuiTableRow-root:last-child td": { borderBottom: 0 },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell>Bem</TableCell>
              <TableCell>Categoria</TableCell>
              <TableCell align="right">Valor atual</TableCell>
              <TableCell align="center">Variação</TableCell>
              <TableCell>Data aquisição</TableCell>
              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtrados.map((bem) => (
              <TableRow key={bem.id} hover>
                <TableCell sx={{ fontWeight: 500 }}>{bem.nome}</TableCell>
                <TableCell sx={{ color: "text.secondary" }}>{bem.categoria}</TableCell>
                <TableCell align="right" sx={{ fontVariantNumeric: "tabular-nums" }}>
                  {formatarMoeda(bem.valorAtual, moeda)}
                </TableCell>
                <TableCell align="center">
                  <Variacao valor={bem.variacao} />
                </TableCell>
                <TableCell sx={{ color: "text.secondary" }}>
                  {formatarData(bem.dataAquisicao)}
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Ver detalhes">
                    <IconButton
                      size="small"
                      aria-label={`Ver detalhes de ${bem.nome}`}
                      onClick={() => setDetalhe(bem)}
                    >
                      <VisibilityOutlinedIcon sx={{ fontSize: 17 }} />
                    </IconButton>
                  </Tooltip>
                  <IconButton
                    size="small"
                    onClick={() => abrirAcao("edit", bem.id)}
                    aria-label={`Editar ${bem.nome}`}
                  >
                    <EditOutlinedIcon sx={{ fontSize: 17 }} />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => abrirAcao("delete", bem.id)}
                    aria-label={`Excluir ${bem.nome}`}
                  >
                    <DeleteOutlineOutlinedIcon sx={{ fontSize: 17 }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filtrados.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: "40px !important", color: "text.secondary" }}
                >
                  Nenhum bem encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 2.5, px: 1.5 }}>
        Mostrando {filtrados.length ? 1 : 0} a {filtrados.length} de {filtrados.length} bens
      </Typography>
    </>
  );
}
