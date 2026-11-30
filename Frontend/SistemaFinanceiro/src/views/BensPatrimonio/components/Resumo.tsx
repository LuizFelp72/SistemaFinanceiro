import { Typography } from "@mui/material";
import { formatarMoeda } from "../../../utils/financeiro";
import Composition from "../Composition";
import { usePatrimonio } from "../context";
import { Card, Summary } from "../styles";

export default function Resumo() {
  const { moeda, bens, totalBens, totalInvestimentos, quantidadeInvestimentos } = usePatrimonio();
  const cards = [
    {
      title: "Patrimônio total",
      value: totalBens + totalInvestimentos,
      description: `${bens.length} bens e investimentos cadastrados`,
    },
    { title: "Total de bens", value: totalBens, description: "Imóveis, veículos e outros" },
    {
      title: "Total de investimentos",
      value: totalInvestimentos,
      description: `${quantidadeInvestimentos} aplicações cadastradas`,
    },
  ];
  return (
    <Summary>
      {cards.map((item) => (
        <Card
          key={item.title}
          sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}
        >
          <Typography
            component="h2"
            sx={{ color: "text.secondary", fontSize: 12, fontWeight: 500, mb: 1.5 }}
          >
            {item.title}
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: 24, lg: 23 },
              fontWeight: 700,
              letterSpacing: "-.5px",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {formatarMoeda(item.value, moeda)}
          </Typography>
          <Typography sx={{ fontSize: 11, color: "text.secondary", mt: 1.25 }}>
            {item.description}
          </Typography>
        </Card>
      ))}
      <Composition bens={bens} currency={moeda} />
    </Summary>
  );
}
