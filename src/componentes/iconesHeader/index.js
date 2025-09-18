import perfil from "../../imagem/perfil.svg";
import sacola from "../../imagem/sacola.svg";

import styled from "styled-components";

const IconeLi = styled.li`
   padding:10px;
    
   
    &:hover {
     filter: drop-shadow(1px 1px 8px gold);     
    }

`
const IconeUl = styled.ul`
    display: flex; 
    align-items: center;
    list-style: none;
    padding:0px;

     
    
`

const IconeImg = styled.img`
     width: 25px;
    height: 25px;
   
    
`

function icon() {
    const icones = [perfil , sacola]
    return(
        <IconeUl>
        {
            icones.map((ic)=><IconeLi><IconeImg src ={ic}></IconeImg></IconeLi>)
        }
        </IconeUl>
    )
}
export default icon;
