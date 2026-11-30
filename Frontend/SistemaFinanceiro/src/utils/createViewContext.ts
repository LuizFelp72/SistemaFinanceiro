import { createContext, createElement, useContext, type ReactNode } from "react";

/**
 * Cria o par Provider/hook de uma view: a lógica fica em `useValue`
 * e os componentes de design apenas consomem o resultado.
 */
export function createViewContext<P extends object, V extends object>(
  name: string,
  useValue: (props: P) => V,
) {
  const Context = createContext<V | null>(null);

  function Provider({ children, ...props }: P & { children: ReactNode }) {
    const value = useValue(props as unknown as P);
    return createElement(Context.Provider, { value }, children);
  }

  function useView() {
    const value = useContext(Context);
    if (!value) throw new Error(`O contexto ${name} exige o Provider correspondente.`);
    return value;
  }

  return [Provider, useView] as const;
}
