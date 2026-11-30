import {
  Avatar,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import EditOutlined from "@mui/icons-material/EditOutlined";
import DeleteOutline from "@mui/icons-material/DeleteOutlineOutlined";
import { centavos, dinheiro, tipos, type Conta } from "../accounts";
import { useContas } from "../context";

export default function CartaoConta({ conta }: { conta: Conta }) {
  const { destinos, setAction, setMovimento } = useContas();
  return (
    <Paper component="article" sx={{ p: 2.5 }}>
      <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
        <Avatar
          aria-hidden="true"
          variant="rounded"
          sx={{ bgcolor: "primary.dark" }}
        >
          {conta.nome.slice(0, 1).toUpperCase()}
        </Avatar>
        <Typography
          component="h2"
          variant="subtitle1"
          sx={{ flex: 1, fontWeight: 600, overflowWrap: "anywhere" }}
        >
          {conta.nome}
        </Typography>
        <IconButton
          aria-label={`Editar ${conta.nome}`}
          onClick={() => setAction({ mode: "edit", conta })}
        >
          <EditOutlined fontSize="small" />
        </IconButton>
        <IconButton
          aria-label={`Excluir ${conta.nome}`}
          onClick={() => setAction({ mode: "delete", conta })}
        >
          <DeleteOutline fontSize="small" />
        </IconButton>
      </Stack>
      <Stack
        direction="row"
        sx={{ mt: 3, alignItems: "center", justifyContent: "space-between" }}
      >
        <Typography color="text.secondary" variant="body2">
          {tipos[conta.tipo]}
        </Typography>
        {!conta.ativo && <Chip size="small" label="Inativa" />}
      </Stack>
      <Typography
        variant="h5"
        component="p"
        sx={{
          mt: 0.5,
          overflowWrap: "anywhere",
          fontVariantNumeric: "tabular-nums",
          color:
            centavos(conta.saldo_atual) < 0n ? "error.dark" : "text.primary",
        }}
      >
        {dinheiro(centavos(conta.saldo_atual), conta.moeda)}
      </Typography>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          borderTop: 1,
          borderColor: "divider",
          mt: 2,
          pt: 2,
          flexWrap: "wrap",
          rowGap: 1,
        }}
      >
        <Button
          variant="outlined"
          size="small"
          onClick={() => setMovimento({ mode: "extrato", conta })}
        >
          Extrato
        </Button>
        <Button
          size="small"
          disabled={!conta.ativo || !destinos(conta).length}
          onClick={() => setMovimento({ mode: "transferir", conta })}
        >
          Transferir
        </Button>
      </Stack>
    </Paper>
  );
}
