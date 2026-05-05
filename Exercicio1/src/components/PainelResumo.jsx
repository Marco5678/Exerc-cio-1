import { useState } from 'react';
import NumeroInfo from './NumeroInfo';
import StatusUsuario from './StatusUsuario';
import Produto from './Produto';
import './PainelResumo.css';

export default function PainelResumo() {
  const [numero, setNumero] = useState('');
  const [usuario, setUsuario] = useState({ nome: '', ativo: false });
  const [produto, setProduto] = useState({ nome: '', quantidade: 0 });

  return (
    <div className="painel-resumo">
      <h2>Painel de Resumo</h2>
      <section className="secao-numero">
        <h3>Verificação de Número</h3>
        <input
          type="number"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          placeholder="Digite um número"
        />
        {numero !== '' && <NumeroInfo numero={Number(numero)} />}
      </section>
      <section className="secao-usuario">
        <h3>Status do Usuário</h3>
        <input
          type="text"
          value={usuario.nome}
          onChange={(e) => setUsuario({ ...usuario, nome: e.target.value })}
          placeholder="Nome do usuário"
        />
        <label>
          <input
            type="checkbox"
            checked={usuario.ativo}
            onChange={(e) => setUsuario({ ...usuario, ativo: e.target.checked })}
          />
          Ativo
        </label>
        {usuario.nome.trim() !== '' && <StatusUsuario usuario={usuario} />}
      </section>
      <section className="secao-produto">
        <h3>Produto em Estoque</h3>
        <input
          type="text"
          value={produto.nome}
          onChange={(e) => setProduto({ ...produto, nome: e.target.value })}
          placeholder="Nome do produto"
        />
        <input
          type="number"
          value={produto.quantidade}
          onChange={(e) => setProduto({ ...produto, quantidade: Number(e.target.value) })}
          placeholder="Quantidade"
        />
        {produto.nome.trim() !== '' && (
          <Produto nome={produto.nome} quantidade={produto.quantidade} />
        )}
      </section>
    </div>
  );
}