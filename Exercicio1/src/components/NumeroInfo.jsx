import './NumeroInfo.css';

export default function NumeroInfo({ numero }) {
  const tipo = numero === 0 ? 'zero' : numero % 2 === 0 ? 'par' : 'impar';
  
  const mensagem = numero === 0 
    ? 'Este é um número ZERO' 
    : numero % 2 === 0 
      ? 'Este é um número PAR' 
      : 'Este é um número ÍMPAR';

  return (
    <div className={`numero-info numero-${tipo}`}>
      <h2>Número: {numero}</h2>
      <p>{mensagem}</p>
    </div>
  );
}
