import './App.css'
import Evento from './components/Evento'
import Condicional from './components/Condicional'
function App() {


  return (
    <div className='App'>
      <h1>Eventos e Renderização por Condição</h1>
      <Evento/>
      <Condicional/>
    </div>
  )
}

export default App
