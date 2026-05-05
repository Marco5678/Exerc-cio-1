import { useState } from 'react'
import NumeroInfo from './components/NumeroInfo'
import StatusUsuario from './components/StatusUsuario'
import ClassificacaoNota from './components/ClassificacaoNota'
import Produto from './components/Produto'
import PainelResumo from './components/PainelResumo'
import './App.css'
import './components/PainelResumo.css'

function App() {
  const [numero, setNumero] = useState('')
  const [nota, setNota] = useState('')
  const [statusNome, setStatusNome] = useState('João Silva')
  const [statusAtivo, setStatusAtivo] = useState(true)
  const [produtoNomeInput, setProdutoNomeInput] = useState('Notebook')
  const [produtoQuantidadeInput, setProdutoQuantidadeInput] = useState(5)

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Exercícios React</h1>

      <section style={{ marginBottom: '40px' }}>
        <h2>Exercício 1 - NumeroInfo</h2>
        <div style={{ margin: '20px 0' }}>
          <label htmlFor="numero-input">Digite um número: </label>
          <input
            id="numero-input"
            type="number"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            style={{ padding: '8px', fontSize: '16px' }}
          />
        </div>
        {numero !== '' && <NumeroInfo numero={Number(numero)} />}
      </section>

      <section className="secao-usuario" style={{ marginBottom: '40px' }}>
        <h2>Exercício 2 - StatusUsuario</h2>
        <div style={{ margin: '20px 0' }}>
          <label htmlFor="status-nome">Nome do usuário: </label>
          <input
            id="status-nome"
            type="text"
            value={statusNome}
            onChange={(e) => setStatusNome(e.target.value)}
            style={{ marginRight: '12px', padding: '8px', fontSize: '16px' }}
          />
          <label htmlFor="status-ativo" style={{ fontSize: '16px' }}>
            <input
              id="status-ativo"
              type="checkbox"
              checked={statusAtivo}
              onChange={(e) => setStatusAtivo(e.target.checked)}
              style={{ marginRight: '6px' }}
            />
            Ativo
          </label>
        </div>
        {statusNome.trim() !== '' && (
          <StatusUsuario usuario={{ nome: statusNome, ativo: statusAtivo }} />
        )}
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Exercício 3 - ClassificacaoNota</h2>
        <div style={{ margin: '20px 0' }}>
          <label htmlFor="nota-input">Digite uma nota (0-10): </label>
          <input
            id="nota-input"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            style={{ padding: '8px', fontSize: '16px' }}
          />
        </div>
        {nota !== '' && <ClassificacaoNota nota={Number(nota)} />}
      </section>

      <section className="secao-produto" style={{ marginBottom: '40px' }}>
        <h2>Exercício 4 - Produto</h2>
        <div style={{ margin: '20px 0' }}>
          <label htmlFor="produto-nome">Nome do produto: </label>
          <input
            id="produto-nome"
            type="text"
            value={produtoNomeInput}
            onChange={(e) => setProdutoNomeInput(e.target.value)}
            style={{ marginRight: '12px', padding: '8px', fontSize: '16px' }}
          />
          <label htmlFor="produto-quantidade" style={{ fontSize: '16px' }}>
            Quantidade:
            <input
              id="produto-quantidade"
              type="number"
              min="0"
              value={produtoQuantidadeInput}
              onChange={(e) => setProdutoQuantidadeInput(Number(e.target.value))}
              style={{ width: '80px', marginLeft: '8px', padding: '8px', fontSize: '16px' }}
            />
          </label>
        </div>
        {produtoNomeInput.trim() !== '' && (
          <Produto nome={produtoNomeInput} quantidade={produtoQuantidadeInput} />
        )}
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Exercício 5 - PainelResumo</h2>
        <PainelResumo />
      </section>
    </div>
  )
}

export default App
