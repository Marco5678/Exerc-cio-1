import './NumeroInfo.css';

export default function NumeroInfo({ numero }) {
  const tipo = numero === 0 ? 'zero' : numero % 2 === 0 ? 'par' : 'impar';
  const resultado = numero === 0 ? 'Zero' : tipo === 'par' ? 'Par' : 'Ímpar';

  return (
    <div className={`numero-info numero-${tipo}`}>
      <h2>Número recebido: {numero}</h2>
      <p>{resultado}</p>
    </div>
  );
}
