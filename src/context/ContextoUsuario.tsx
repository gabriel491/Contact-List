import { createContext } from "react";
import type { ReactNode } from "react";

// 1. Desenhamos o formato dos dados que a rÃ¡dio vai transmitir
interface Usuario {
  nome: string;
  email: string;
  logado: boolean;
}

// 2. Criamos o contexto. O valor inicial Ã© null (ninguÃ©m logado ainda).
export const ContextoUsuario = createContext<Usuario | null>(null);

// 3. Avisamos ao TypeScript que o Provider vai abraÃ§ar outros componentes (children)
interface ContextoProviderProps {
  children: ReactNode;
}

export const ContextoProvider = ({ children }: ContextoProviderProps) => {
  // 4. Aqui nÃ³s criamos a informaÃ§Ã£o real que serÃ¡ transmitida!
  const usuarioAtual = {
    nome: "Xablau",
    email: "xablau@email.com",
    logado: true,
  };

  return <ContextoUsuario.Provider value={usuarioAtual}>{children}</ContextoUsuario.Provider>;
};

