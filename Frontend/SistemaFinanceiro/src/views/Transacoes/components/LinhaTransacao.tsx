import { Chip, IconButton, TableCell, TableRow, Typography } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { label } from "../../../services/finance";
import {
  CORES_CATEGORIA,
  capitalizar,
  formatarData,
  formatarMoeda,
} from "../../../utils/financeiro";
import { useTransacoes, type Transacao } from "../context";
import { CORES, estiloCelula } from "../styles";

const estiloChip = { fontWeight: 600, fontSize: 12 };

export default function LinhaTransacao({ transacao: t }: { transacao: Transacao }) {
  const { abrirAcao, setDetalhe } = useTransacoes();
  const corCategoria = CORES_CATEGORIA[t.categoria] ?? CORES_CATEGORIA.Outros;
  const corTipo = t.tipo === "receita" ? CORES.verde : CORES.vermelho;
  const concluida = t.status === "concluída";

  return (
    <TableRow hover>
      <TableCell sx={estiloCelula}>{formatarData(t.data)}</TableCell>
      <TableCell sx={estiloCelula}>{t.descricao}</TableCell>
      <TableCell sx={estiloCelula}>
        <Chip
          size="small"
          label={t.categoria}
          sx={{ ...estiloChip, backgroundColor: corCategoria.bg, color: corCategoria.cor }}
        />
      </TableCell>
      <TableCell sx={estiloCelula}>
        <Chip
          size="small"
          label={label(t.tipo)}
          sx={{
            ...estiloChip,
            backgroundColor: t.tipo === "receita" ? "#E6F7EF" : "#FDEBEC",
            color: corTipo,
          }}
        />
      </TableCell>
      <TableCell align="right" sx={estiloCelula}>
        <Typography component="span" sx={{ fontSize: 14, fontWeight: 600, color: corTipo }}>
          {t.tipo === "despesa" ? "-" : ""}
          {formatarMoeda(t.valor, t.moeda)}
        </Typography>
      </TableCell>
      <TableCell sx={estiloCelula}>
        <Chip
          size="small"
          label={capitalizar(t.status)}
          sx={{
            ...estiloChip,
            backgroundColor: concluida ? "#E6F7EF" : "#FEF3E2",
            color: concluida ? CORES.verde : CORES.laranja,
          }}
        />
      </TableCell>
      <TableCell sx={{ ...estiloCelula, color: CORES.texto }}>{t.conta}</TableCell>
      <TableCell align="right" sx={estiloCelula}>
        <IconButton
          size="small"
          aria-label={`Ver detalhes de ${t.descricao}`}
          onClick={() => setDetalhe(t)}
        >
          <VisibilityOutlinedIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => abrirAcao("edit", t.id)}
          aria-label={`Editar ${t.descricao}`}
        >
          <EditOutlinedIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => abrirAcao("delete", t.id)}
          aria-label={`Excluir ${t.descricao}`}
        >
          <DeleteOutlineOutlinedIcon fontSize="small" />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}
