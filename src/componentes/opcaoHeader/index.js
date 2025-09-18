
import styled from 'styled-components';

const OpcaoHeaderUl = styled.ul`
    display: flex;
   
    list-style: none;
    color:white;
    padding:10px;
    cursor: pointer;
`
const OpcaoHeaderLi = styled.li`

    margin: 5px;
    filter: drop-shadow(1px 1px 1px black);

 &:hover {
  color: gold;
}
`

function OpcaoHeader(){
    
const textoOpcoes = ['Categorias','Minha Estante','favorito']
    return (
    <OpcaoHeaderUl>
    {
      textoOpcoes.map((texto) => <OpcaoHeaderLi> <p>{texto}</p> </OpcaoHeaderLi>)
    }
    </OpcaoHeaderUl>
    )
}

export default OpcaoHeader;