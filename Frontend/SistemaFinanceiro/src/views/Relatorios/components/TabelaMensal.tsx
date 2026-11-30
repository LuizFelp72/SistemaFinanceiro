import {
  Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from "@mui/material";
import { useRelatorios } from "../context";

export default function TabelaMensal() {
  const { months, money } = useRelatorios();
  return (
    <Box component={Paper} sx={{ p: 2 }}>
      <TableContainer>
        <Table size="small" aria-label="Resumo mensal">
          <TableHead>
            <TableRow>
              {["Mês", "Receitas", "Despesas", "Saldo"].map((t) => (
                <TableCell key={t}>{t}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {months.map((m) => (
              <TableRow key={m.name}>
                <TableCell>{m.name}</TableCell>
                {[m.income, m.expense, m.income - m.expense].map((n, i) => (
                  <TableCell key={i}>{money(n)}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
