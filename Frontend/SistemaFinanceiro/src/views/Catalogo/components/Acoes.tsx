import { Box, Button } from "@mui/material";
import type { Row } from "../../../services/finance";
import { useCatalogo } from "../context";

export default function Acoes({ row }: { row: Row }) {
  const { abrirAcao } = useCatalogo();
  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <Button
        size="small"
        aria-label={`Editar ${row.nome}`}
        onClick={() => abrirAcao("edit", row)}
      >
        Editar
      </Button>
      <Button
        size="small"
        color="error"
        aria-label={`Excluir ${row.nome}`}
        onClick={() => abrirAcao("delete", row)}
      >
        Excluir
      </Button>
    </Box>
  );
}
