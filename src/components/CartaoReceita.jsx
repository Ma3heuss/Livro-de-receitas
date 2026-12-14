
import Etiqueta from "./Etiqueta"
// a peca cartaoreceita com a foto e o nome da pizza
// aula react e o primeiro componente
function CartaoReceita() {

    const preparo = 20
    const cozimento = 15

    const porcoes = 4
    const nota = 4.6

  return (
    <article className="cartao">
      <img
        className="cartao__foto"
        src="https://cdn.dummyjson.com/recipe-images/1.webp"
        alt="Pizza margherita"
      />
      <div className="cartao__corpo">
        <h2 className="cartao__nome">Pizza margherita</h2>
        <p className="cartao__info">Italiana, {preparo * cozimento} minutos.</p>
        <p className="cartao__info">{porcoes} porções, nota {nota}</p>
        <div className="cartao__rodape"><Etiqueta dificuldade={"Easy"}/></div>
      </div>
    </article>
  )
}

export default CartaoReceita