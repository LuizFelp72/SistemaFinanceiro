import { Box, Paper, Typography } from "@mui/material";
import { useContas } from "../context";
import { grid } from "../styles";

export default function Resumo() {
  const { resumo } = useContas();
  return (
    <Box sx={grid}>
      {resumo.map((card) => (
        <Paper key={card.title} sx={{ p: 2.5, overflowWrap: "anywhere" }}>
          <Typography variant="body2" color="text.secondary">
            {card.title}
          </Typography>
          {card.lines.map((line) => (
            <Typography key={line} variant="h6" component="p">
              {line}
            </Typography>
          ))}
          {card.hint && <Typography variant="caption">{card.hint}</Typography>}
        </Paper>
      ))}
    </Box>
  );
}
