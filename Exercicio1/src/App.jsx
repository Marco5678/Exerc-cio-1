import { useState } from 'react'
import NumeroInfo from './components/NumeroInfo'
import './App.css'

function App() {
  const [numero, setNumero] = useState('')

  return (
    <>
      <h1>NumeroInfo</h1>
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
    </>
  )
}

export default App
