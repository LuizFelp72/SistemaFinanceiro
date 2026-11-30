import { useState, type ChangeEvent } from "react";
import { InputAdornment, TextField, type TextFieldProps } from "@mui/material";

const symbols: Record<string, string> = { BRL: "R$", USD: "US$", EUR: "€", GBP: "£" };

const currencySymbol = (currency?: string) => {
  const code = (currency || "BRL").toUpperCase();
  return symbols[code] ?? code;
};

/** "1234.5" | "1234,50" | "-10" -> { negative, digits } (digits em centavos, sem zeros à esquerda). */
function toCents(raw: string) {
  const text = (raw ?? "").trim();
  if (!text) return { negative: false, digits: "" };
  const negative = text.startsWith("-");
  const [int = "", frac = ""] = text.replace(/[^\d.,]/g, "").replace(",", ".").split(".");
  const digits = (int + frac.padEnd(2, "0").slice(0, 2)).replace(/^0+(?=\d)/, "");
  return { negative, digits };
}

function mask(digits: string, negative: boolean) {
  if (!digits) return negative ? "-" : "";
  const padded = digits.padStart(3, "0");
  const int = padded.slice(0, -2).replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${negative ? "-" : ""}${int},${padded.slice(-2)}`;
}

/** Valor bruto enviado ao backend: "1234.56". */
function toRaw(digits: string, negative: boolean) {
  if (!digits) return "";
  const padded = digits.padStart(3, "0");
  const int = padded.slice(0, -2).replace(/^0+(?=\d)/, "");
  return `${negative && Number(digits) ? "-" : ""}${int}.${padded.slice(-2)}`;
}

type Props = Omit<TextFieldProps, "value" | "defaultValue" | "onChange" | "type"> & {
  name: string;
  currency?: string;
  value?: string;
  defaultValue?: string | number;
  allowNegative?: boolean;
  maxDigits?: number;
  onValueChange?: (raw: string) => void;
};

/**
 * Campo monetário com máscara (ex.: R$ 1.234,56 / US$ / €). Digita-se apenas números;
 * o valor é preenchido da direita para a esquerda em centavos. O valor bruto ("1234.56")
 * é enviado em um input oculto com o mesmo `name`, funcionando em formulários controlados ou não.
 */
export default function MoneyField({ name, currency, value, defaultValue, allowNegative = false, maxDigits = 15, onValueChange, slotProps, ...rest }: Props) {
  const [internal, setInternal] = useState(() => toCents(String(defaultValue ?? "")));
  const state = value !== undefined ? toCents(value) : internal;
  const display = mask(state.digits, state.negative);

  function change(event: ChangeEvent<HTMLInputElement>) {
    const text = event.target.value;
    const digits = text.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, maxDigits);
    const negative = allowNegative && text.includes("-");
    setInternal({ digits, negative });
    onValueChange?.(toRaw(digits, negative));
  }

  const input = (slotProps?.input ?? {}) as object;
  const htmlInput = (slotProps?.htmlInput ?? {}) as object;
  return (
    <>
      <TextField
        {...rest}
        value={display}
        onChange={change}
        slotProps={{
          ...slotProps,
          input: { ...input, startAdornment: <InputAdornment position="start">{currencySymbol(currency)}</InputAdornment> },
          htmlInput: { ...htmlInput, inputMode: allowNegative ? "text" : "numeric", autoComplete: "off" },
        }}
      />
      <input type="hidden" name={name} value={toRaw(state.digits, state.negative)} />
    </>
  );
}
