import './estilo.css'

function cardRecomenda({titulo,subtitulo,descricao,img}) {
    return(
       <div className='div_card'>
            <h3 className='div_h3'>{titulo}</h3>
            <h4 className='div_h4'>{subtitulo}</h4>
            <p className='div_p'>{descricao}</p>
            <img src={img}></img>
            <button className='btn'>Sabe mais</button>
        </div> 
    )
}

export default cardRecomenda;