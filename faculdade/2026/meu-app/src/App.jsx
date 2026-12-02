import { useState } from 'react'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Contador {count}
        </button>
        <Card 
          title="Meu Card" 
          content="Este é o conteúdo do meu card." >
        <button
          type="button"
          onClick={() => setCount((count) => count + 1)}
        >
          Incrementar Contador
        </button>
        </Card>
        <Card 
          title="Outro Card" 
          content="Este é o conteúdo do outro card." />
      </section>


      <section id="spacer"></section>
    </>
  )
}

export default App
