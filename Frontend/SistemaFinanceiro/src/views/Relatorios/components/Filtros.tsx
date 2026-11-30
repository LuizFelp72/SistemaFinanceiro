import { MenuItem, Stack, TextField } from "@mui/material";
import { useRelatorios } from "../context";

export default function Filtros() {
  const { year, setYear, years, currency, setCurrency, currencies } = useRelatorios();
  return (
    <Stack direction="row" spacing={2}>
      <TextField
        select
        label="Ano"
        size="small"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      >
        {years.map((y) => (
          <MenuItem key={y} value={y}>
            {y}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        size="small"
        label="Moeda"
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
