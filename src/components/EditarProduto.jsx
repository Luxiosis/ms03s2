import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditarProduto = () => {
  const { id } = useParams();
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduto();
  }, [id]);

  const fetchProduto = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/produtos/${id}`);
      const { nome, preco, descricao, imagem } = response.data;
      setNome(nome);
      setPreco(preco);
      setDescricao(descricao);
      setImagem(imagem);
    } catch (error) {
      console.error('Erro ao buscar produto:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3001/produtos/${id}`, {
        nome,
        preco: parseFloat(preco),
        descricao,
        imagem,
      });
      alert('Produto atualizado com sucesso!');
      navigate('/'); // Redireciona para a listagem
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      alert('Erro ao atualizar produto.');
    }
  };

  return (
    <div>
      <h2>Editar Produto</h2>
      <form onSubmit={handleSubmit}>
        <label>Nome:</label>
        <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <br />
        <label>Preço:</label>
        <input type="number" value={preco} onChange={(e) => setPreco(e.target.value)} required />
        <br />
        <label>Descrição:</label>
        <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
        <br />
        <label>URL da Imagem:</label>
        <input type="text" value={imagem} onChange={(e) => setImagem(e.target.value)} required />
        <br />
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
};

export default EditarProduto;