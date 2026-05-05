import './ClassificacaoNota.css';

export default function ClassificacaoNota({ nota }) {
  const classificacao = nota >= 9 ? 'excelente' :
                        nota >= 7 ? 'bom' :
                        nota >= 5 ? 'regular' : 'insuficiente';

  const textoClassificacao = nota >= 9 ? 'Excelente' :
                             nota >= 7 ? 'Bom' :
                             nota >= 5 ? 'Regular' : 'Insuficiente';

  return (
    <div className={`classificacao-nota ${classificacao}`}>
      <h3>Nota: {nota}</h3>
      <p>Classificação: {textoClassificacao}</p>
    </div>
  );
}