import { Paper, Typography } from "@mui/material";
import Chart from "../../../components/Chart";
import { useRelatorios } from "../context";

export default function EvolucaoMensal() {
  const { months, vazio, currency, year } = useRelatorios();
  return (
    <Paper sx={{ p: 2.5 }}>
      <Typography component="h2" variant="h6">
        Evolução mensal
      </Typography>
      <Chart
        empty={vazio}
        label={`Receitas e despesas em ${currency} de ${year}`}
        option={{
          tooltip: { trigger: "axis", renderMode: "richText" },
          grid: { left: 54, right: 12, top: 18, bottom: 28 },
          xAxis: { type: "category", data: months.map((m) => m.name) },
          yAxis: { type: "value" },
          series: [
            {
              name: "Receitas",
              type: "line",
              data: months.map((m) => Number(m.income) / 100),
              itemStyle: { color: "#168257" },
            },
            {
              name: "Despesas",
              type: "line",
              data: months.map((m) => Number(m.expense) / 100),
              itemStyle: { color: "#bd384c" },
            },
          ],
        }}
      />
    </Paper>
  );
}
