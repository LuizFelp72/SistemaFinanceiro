import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography,
} from "@mui/material";
import { label } from "../../../services/finance";
import { capitalizar, formatarData, formatarMoeda } from "../../../utils/financeiro";
import { useTransacoes } from "../context";

export default function DetalheDialog() {
  const { detalhe, setDetalhe } = useTransacoes();
  return (
    <Dialog open={!!detalhe} onClose={() => setDetalhe(null)} aria-labelledby="transacao-detalhe">
      <DialogTitle id="transacao-detalhe">{detalhe?.descricao}</DialogTitle>
      {detalhe && (
        <DialogContent>
          <Typography>
            {label(detalhe.tipo)} · {formatarMoeda(detalhe.valor, detalhe.moeda)}
          </Typography>
          <Typography>
            {formatarData(detalhe.data)} · {detalhe.conta}
            {detalhe.destino && " → " + detalhe.destino}
          </Typography>
          <Typography>
            {detalhe.categoria} · {capitalizar(detalhe.status)}
          </Typography>
        </DialogContent>
      )}
      <DialogActions>
        <Button onClick={() => setDetalhe(null)}>Fechar</Button>
      </DialogActions>
    </Dialog>
  );
}
