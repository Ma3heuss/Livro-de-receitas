import Etiqueta from './Etiqueta.jsx'

function CartaoReceita({
  nome,
  foto,
  cozinha,
  minutos,
  dificuldade,
  porcoes,
  nota
}) {
 
  

  return (
    <article className="cartao">
      <img className="cartao__foto" src={foto} alt={nome} />
      <div className="cartao__corpo">
        <h2 className="cartao__nome">{nome}</h2>
        <p className="cartao__info">{cozinha}, {minutos} minutos</p>
        <p className="cartao__info">{porcoes} porções, nota {nota}</p>
        <div className="cartao__rodape">
          <Etiqueta dificuldade={dificuldade} />
        </div>
      </div>
    </article>
  )
}

export default CartaoReceita