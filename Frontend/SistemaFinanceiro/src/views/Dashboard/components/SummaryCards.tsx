import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import ArrowCircleDownOutlinedIcon from "@mui/icons-material/ArrowCircleDownOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CottageOutlinedIcon from "@mui/icons-material/CottageOutlined";
import { useDashboard } from "../context";
import { SummaryGrid } from "../styles";
import SummaryCard from "./SummaryCard";

const descricaoTotais = "Transações concluídas no período";

export default function SummaryCards() {
  const { moeda, saldoTotal, resumo, patrimonioLiquido } = useDashboard();
  return (
    <SummaryGrid>
      <SummaryCard
        title="Saldo total"
        value={saldoTotal}
        currency={moeda}
        description="Saldo inicial + movimentações concluídas"
        icon={AccountBalanceWalletOutlinedIcon}
        color="#7057F0"
        background="#F3F0FF"
      />
      <SummaryCard
        title="Receitas"
        value={resumo.receitas}
        currency={moeda}
        description={descricaoTotais}
        icon={ArrowCircleDownOutlinedIcon}
        color="#21A366"
        background="#EDFAF3"
      />
      <SummaryCard
        title="Despesas"
        value={resumo.despesas}
        currency={moeda}
        description={descricaoTotais}
        icon={DeleteOutlineOutlinedIcon}
        color="#E5535E"
        background="#FFF0F1"
      />
      <SummaryCard
        title="Patrimônio líquido"
        value={patrimonioLiquido}
        currency={moeda}
        description="Saldo do período + valor atual dos bens"
        icon={CottageOutlinedIcon}
        color="#7057F0"
        background="#F3F0FF"
      />
    </SummaryGrid>
  );
}
