import { Routes, Route } from 'react-router-dom';
import CadastroProduto from './components/CadastroProduto';
import ListaProdutos from './components/ListaProdutos';
import EditarProduto from './components/EditarProduto';

function App() {
  return (
    <div>
      <h1>Gerenciamento de Produtos</h1>
      <Routes>
        <Route path="/" element={<ListaProdutos />} />
        <Route path="/cadastrar" element={<CadastroProduto />} />
        <Route path="/editar/:id" element={<EditarProduto />} />
      </Routes>
    </div>
  );
}

export default App;