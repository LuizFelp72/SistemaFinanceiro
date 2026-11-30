import {
  Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography,
} from "@mui/material";
import { formatarData, formatarMoeda } from "../../../utils/financeiro";
import { usePatrimonio } from "../context";
import Variacao from "./Variacao";

export default function DetalheDialog() {
  const { moeda, detalhe, setDetalhe } = usePatrimonio();
  return (
    <Dialog open={Boolean(detalhe)} onClose={() => setDetalhe(null)} fullWidth maxWidth="xs">
      <DialogTitle>{detalhe?.nome}</DialogTitle>
      <DialogContent>
        {detalhe && (
          <Box sx={{ display: "grid", gap: 2, pt: 1 }}>
            {[
              { label: "Categoria", value: detalhe.categoria },
              { label: "Valor atual", value: formatarMoeda(detalhe.valorAtual, moeda) },
              { label: "Data de aquisição", value: formatarData(detalhe.dataAquisicao) },
            ].map((item) => (
              <Box key={item.label}>
                <Typography variant="caption" color="text.secondary">
                  {item.label}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 500, mt: 0.25 }}>
                  {item.value}
                </Typography>
              </Box>
            ))}
            <Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mb: 0.5 }}
              >
                Variação
              </Typography>
              <Variacao valor={detalhe.variacao} />
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setDetalhe(null)}>Fechar</Button>
      </DialogActions>
    </Dialog>
  );
}
