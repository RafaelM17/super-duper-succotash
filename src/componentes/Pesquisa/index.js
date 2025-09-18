import Input from "../Input/index"
import PesquisaContainer from "../PesquisaContainer/index"
import Titulo from "../Titulo/index";
import TituloH2 from "../TituloH2/index";
import {useState} from 'react';
import {livros} from './dadosPesquisa';
import styled from "styled-components";

const Imagem = styled.div`
display: flex;
position: relative;
    right: -800px;
   

width: 100px;
height: 200px;
padding:5px;



img {

    width: 200px;
    height: 200px;

}
 p {

  color:black;
  font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
  margin:10px;
 }

`

function Pesquisa() {

    const [livrosPesquisados, setLivrosPesquisados ] = useState([])

       

    return (
        <PesquisaContainer>
         <Titulo cor="#8b174dff">Já sabe por onde começar?</Titulo>
       
         <TituloH2>Encontre seu livro em nossa estante</TituloH2>
        <Input placeholder="" onBlur={ evento => {
            const textoDigitlizado = evento.target.value
            const resultadoPesquisa = livros.filter( livros => livros.nome.toLowerCase().includes(textoDigitlizado))
            setLivrosPesquisados(resultadoPesquisa)
        }} />
        {
            livrosPesquisados.map( livro => (
                <Imagem key={livro.id}>
                    <p>
                        {livro.nome}
                    </p>
                <img src={livro.src} alt="{livro.nome}"></img>
                </Imagem>
            ))
        }

        </PesquisaContainer>
         
    )
}

export default Pesquisa;