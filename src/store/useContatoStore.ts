import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 1. Tipagem (TypeScript): Desenhamos o que a nossa Loja vai ter
interface Contato {
  id: string;
  nome: string;
  email: string;
}

interface ContatoStore {
  // O Estado (os dados)
  meusContatos: Contato[];
  // A Ação (a função que muda os dados)
  adicionarContato: (novoContato: Contato) => void;
}

// 2. Criando a Loja mágica com o Zustand
// Abraçamos a criação da loja com o persist(...)
export const useContatoStore = create<ContatoStore>() (
  
  persist(
    (set) => ({
    
    // Valor inicial (começa com a lista vazia)
    meusContatos: [],

    // Função para adicionar um novo contato na lista
    adicionarContato: (novoContato) => 
      set((estadoAtual) => ({
        // Copiamos a lista atual (...estadoAtual.meusContatos) e jogamos o novo no final
        meusContatos: [...estadoAtual.meusContatos, novoContato]
      })),
    }),
    // 3. Este segundo parâmetro do persist é um objeto de configuração
    {
      // Damos um nome único para a "gaveta" onde o navegador vai guardar os dados
      name: 'armazenamento-contatos',
    }
)
);