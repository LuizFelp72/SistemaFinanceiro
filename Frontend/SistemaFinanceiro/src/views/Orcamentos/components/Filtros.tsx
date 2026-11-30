import { MenuItem, Stack, TextField } from "@mui/material";
import { useOrcamentos } from "../context";

export default function Filtros() {
  const { month, setMonth, currency, setCurrency, currencies } = useOrcamentos();
  return (
    <Stack direction="row" spacing={2}>
      <TextField
        type="month"
        size="small"
        label="Mês"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        slotProps={{ inputLabel: { shrink: true } }}
      />
      <TextField
        label="Moeda"
        select
        size="small"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        {currencies.map((c) => (
          <MenuItem key={c} value={c}>
            {c}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );
}
