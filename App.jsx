// function App() {
//   let nome = Gabriel
//   return(
//     <div>Ola, {nome} </div>
//     // <div><h1>Ola react</h1>
//     // <button>Não Clique</button> 
//     // </div> )
// }
// export default App 
import { useState } from "react"
function App(){
  const [numero, setNumero] = useState (0)
  function mais_um () {
    setNumero (numero + 1)
  }
  return (
    <div>
      <h1>{numero}</h1>
      <button onClick={mais_um}>aumentar</button>
    </div>
  )
}
  export default App
