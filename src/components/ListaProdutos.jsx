import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ListaProdutos = () => {
  const [produtos, setProdutos] = useState([]);
  const [pesquisa, setPesquisa] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProdutos();
  }, []);

  const fetchProdutos = async () => {
    try {
      const response = await axios.get('http://localhost:3001/produtos');
      setProdutos(response.data);
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir?')) {
      try {
        await axios.delete(`http://localhost:3001/produtos/${id}`);
        fetchProdutos(); // Atualiza a lista após deleção
      } catch (error) {
        console.error('Erro ao deletar produto:', error);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/editar/${id}`);
  };

  const produtosFiltrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <div>
      <h2>Lista de Produtos</h2>
      <input
        type="text"
        placeholder="Pesquisar por nome..."
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />
      <button onClick={() => navigate('/cadastrar')}>Adicionar Novo Produto</button>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {produtosFiltrados.map((produto) => (
          <div key={produto.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px', width: '200px' }}>
            <img src={produto.imagem} alt={produto.nome} style={{ width: '100%' }} />
            <h3>{produto.nome}</h3>
            <p>Preço: R$ {produto.preco.toFixed(2)}</p>
            <p>{produto.descricao}</p>
            <button onClick={() => handleEdit(produto.id)}>Editar</button>
            <button onClick={() => handleDelete(produto.id)}>Deletar</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListaProdutos;