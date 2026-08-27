import { useState, useEffect, useContext, useRef, useMemo } from "react";
import { CardUsuario } from "./components/CardUsuario";
import { ContextoUsuario } from "./context/ContextoUsuario";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useContatoStore } from "./store/useContatoStore";

interface UsuarioAPI {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

export function App() {
  const [usuarios, setUsuarios] = useState<UsuarioAPI[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState("");
  const inputBuscaRef = useRef<HTMLInputElement>(null);
  const usuario = useContext(ContextoUsuario);
  // Conectando no Zustand (Pegamos a lista e a funcao)
  const meusContatos = useContatoStore((estado) => estado.meusContatos);
  const adicionarContato = useContatoStore((estado) => estado.adicionarContato);

  // Estados para controlar os inputs do Modal
  const [novoNome, setNovoNome] = useState("");
  const [novoEmail, setNovoEmail] = useState("");

  function handleSalvarContato() {
    if (novoNome.trim() === "" || novoEmail.trim() === "") {
      alert("Preencha todos os campos!");
      return;
    }

    // O id pode ser gerado usando a data atual (Date.now) apenas para nao repetir
    adicionarContato({
      id: Date.now().toString(),
      nome: novoNome,
      email: novoEmail,
    });

    // Limpa os campos
    setNovoNome("");
    setNovoEmail("");
  }

  useEffect(() => {
    inputBuscaRef.current?.focus();
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((resposta) => resposta.json())
      .then((dados) => {
        setUsuarios(dados);
        setCarregando(false);
      })
      .catch((erro) => {
        console.error("Deu erro na API!", erro);
        setCarregando(false);
      });
  }, []);

  const usuariosFiltrados = useMemo(
    () =>
      usuarios.filter((usuario) =>
        usuario.name.toLowerCase().includes(busca.toLowerCase()),
      ),
    [busca, usuarios],
  ); // Recalcula se 'usuarios' OU 'busca' mudarem!

  return (
    // min-h-screen garante que o fundo cubra a tela toda, bg-slate-50 e um cinza bem claro
    <div className="min-h-screen bg-slate-50 font-sans p-5 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-center text-3xl font-bold text-gray-800 mb-8">
          Lista de Contatos
        </h1>

        <Dialog>
          {/* O Trigger e o que abre o Modal. asChild diz para ele usar o nosso Button em vez de criar um novo. */}
          <DialogTrigger className={buttonVariants({ variant: "default" })}>
            Adicionar Novo
          </DialogTrigger>

          {/* O Content e a janela flutuante em si */}
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Novo Contato</DialogTitle>
              <DialogDescription>
                Preencha os dados do novo contato aqui. Clique em salvar quando
                terminar.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Nome
                </Label>
                <Input
                  id="name"
                  value={novoNome}
                  onChange={(e) => setNovoNome(e.target.value)}
                  placeholder="Ex: Xablau da Silva"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input
                  id="email"
                  value={novoEmail}
                  onChange={(e) => setNovoEmail(e.target.value)}
                  placeholder="Xablau@email.com"
                  className="col-span-3"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={handleSalvarContato}>Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>

        <p className="text-center text-blue-600 font-bold mb-5">
          Bem-Vind(a), {usuario?.nome}!
        </p>

        <input
          type="text"
          placeholder="Pesquisar pelo nome..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          ref={inputBuscaRef}
          className="w-full p-4 rounded-xl border border-gray-200 text-base mb-8 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
        />

        {carregando ? (
          <div className="text-center text-xl font-bold text-blue-500 py-10 animate-pulse">
            Buscando usuarios na internet...
          </div>
        ) : (
          <div>
            {/* O flex-wrap e justify-center garantem que os cards se adaptem ao tamanho da tela */}
            <div className="flex flex-wrap justify-center gap-2">
              {usuariosFiltrados.map((usuario) => (
                <CardUsuario
                  key={usuario.id}
                  nome={usuario.name}
                  email={usuario.email}
                  empresa={usuario.company.name}
                />
              ))}
            </div>

            {meusContatos.length > 0 && (
              <div className="mb-10">
                <h2 className="text-xl font-bold text-gray-700 mb-4 text-center">
                  Meus Novos Contatos
                </h2>
                <div className="flex flex-wrap justify-center gap-2">
                  {meusContatos.map((contato) => (
                    <CardUsuario
                      key={contato.id}
                      nome={contato.nome}
                      email={contato.email}
                      empresa="Adicionado Manualmente"
                    />
                  ))}
                </div>
              </div>
            )}

            {usuariosFiltrados.length === 0 && (
              <div className="text-center p-10 text-gray-500">
                <h3 className="text-xl mb-2">
                  Nenhum usuario encontrado para "{busca}"
                </h3>
                <p>Tente digitar outro nome.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
