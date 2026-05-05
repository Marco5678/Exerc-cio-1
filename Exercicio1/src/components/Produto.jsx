import './Produto.css';

export default function Produto({ nome, quantidade }) {
  return (
    <div className={`produto ${quantidade > 0 ? 'em-estoque' : 'esgotado'}`}>
      <h3>{nome}</h3>
      <p>{quantidade > 0 ? 'Em estoque' : 'Produto esgotado'}</p>
      {quantidade > 0 && <p>Quantidade disponível: {quantidade}</p>}
    </div>
  );
}
