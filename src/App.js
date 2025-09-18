import './App.css';
import Logo from './componentes/Logo/index';
import Opcao from './componentes/opcaoHeader'
import Icone from './componentes/iconesHeader'
import styled from 'styled-components';
import Pesquisa from './componentes/Pesquisa';
import Footer from './componentes/Footer/index.js'
import CardRecomenda from './componentes/CardRecomenda/index.js'
import C from './imagem/C_programacao.jpg'


const AppContainer = styled.div`

    display: flex;
    justify-content: center;
    background: MediumSlateBlue;
    color:white;
    box-shadow: inset DarkBlue 0px 1px 12px;
`



function App() {
  return (
  <div className="App">
    <header className='App-header'>
    <Logo></Logo>
    <AppContainer >
     <Opcao></Opcao>
     <Icone></Icone>

  </ AppContainer >
     
     <Pesquisa />
 
  </header>
  <CardRecomenda 
  titulo="Tem interesse por..."
  subtitulo="C"
  descricao="Usando Api"
  img={C}
  />
  <Footer />
   </div>

  )
}

export default App;
