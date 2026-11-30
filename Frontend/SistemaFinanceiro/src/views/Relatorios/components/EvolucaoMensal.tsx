import { Paper, Typography } from "@mui/material";
import Chart from "../../../components/Chart";
import { formatarMoeda } from "../../../utils/financeiro";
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
          tooltip: {
            trigger: "axis",
            appendToBody: true,
            confine: true,
            extraCssText: "z-index:1500;",
            textStyle: { fontSize: 12 },
            valueFormatter: (value) => formatarMoeda(Number(value), currency),
          },
          grid: { left: 12, right: 16, top: 20, bottom: 16, containLabel: true },
          xAxis: { type: "category", data: months.map((m) => m.name) },
          yAxis: {
            type: "value",
            axisLabel: {
              formatter: (value: number) =>
                Math.abs(value) >= 1000
                  ? `${currency} ${(value / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil`
                  : `${currency} ${value.toLocaleString("pt-BR")}`,
            },
          },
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
