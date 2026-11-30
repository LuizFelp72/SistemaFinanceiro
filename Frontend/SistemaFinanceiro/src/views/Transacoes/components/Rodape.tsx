import { Box, TablePagination, Typography } from "@mui/material";
import { useTransacoes } from "../context";
import { CORES } from "../styles";

export default function Rodape() {
  const { transacoes, total, paginacao } = useTransacoes();
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
      }}
    >
      <Typography sx={{ color: CORES.texto, fontSize: 13, pl: 1 }}>
        Mostrando {total === 0 ? 0 : paginacao.inicio + 1} a{" "}
        {paginacao.inicio + transacoes.length} de {total} transações
      </Typography>
      <TablePagination
        component="div"
        count={total}
        page={paginacao.page}
        onPageChange={(_, novaPage) => paginacao.setPage(novaPage)}
        rowsPerPage={paginacao.rowsPerPage}
        onRowsPerPageChange={(evento) =>
          paginacao.setRowsPerPage(parseInt(evento.target.value, 10))
        }
        rowsPerPageOptions={[10, 25, 50]}
        labelRowsPerPage="Por página"
        labelDisplayedRows={({ from, to, count }) => `${from}–${to} de ${count}`}
      />
    </Box>
  );
}
