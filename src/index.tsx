import './index.css';
import { createRoot } from 'react-dom/client';
import { App } from './App'; 
import { ContextoProvider } from './context/ContextoUsuario';


const elementoRaiz = document.getElementById('root');

if (elementoRaiz) {
  const root = createRoot(elementoRaiz);
  root.render(
    <ContextoProvider>
      <App />
    </ContextoProvider>
  );
}
