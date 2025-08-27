import livro from '../../imagem/livro.png'
import './estilo_livro.css'
function Livro() {
    return (
        <div className="livro-class">
            <img src={livro}></img>
        </div>
    )
} 

export default Livro