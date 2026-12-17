// App.jsx: a tela do Livro de Receitas. É aqui que você trabalha.
//
// Etapa 1 (E24): troque o aviso pelo seu CartaoReceita, dentro de <div className="grade">.
// Etapa 2 (E25): o seu nome no Rodape e a lista das receitas, com map.
// Etapa 3 (E26): a busca, com o CampoBusca, e as favoritas.
// Etapa 4 (E27): as receitas da API, com Carregando e MensagemErro.

import { useState, useEffect } from 'react'
import Cabecalho from './components/Cabecalho.jsx'
import Rodape from './components/Rodape.jsx'
import CartaoReceita from './components/CartaoReceita.jsx'

import CampoBusca from './components/CampoBusca.jsx'
import Carregando from './components/Carregando.jsx'
import MensagemErro from './components/MensagemErro.jsx'
import ListaVazia from './components/ListaVazia.jsx'

function App() {
  const [receitas, setReceitas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [busca, setBusca] = useState('')
  const [favoritas, setFavoritas] = useState([])
  const [erro, setErro] = useState(false)

  useEffect(() => {
    async function carregarReceitas() {
      try {
        const resposta = await fetch('https://dummyjson.com/recipes')

        if (!resposta.ok) {
          throw new Error('Erro ao buscar receitas')
        }

        const dados = await resposta.json()
        setReceitas(dados.recipes)

      } catch (falha) {
        console.log(falha)
        setErro(true)

      } finally {
        setCarregando(false)
      }
    }

    carregarReceitas()
  }, [])

  const visiveis = receitas.filter((receita) =>
    receita.name.toLowerCase().includes(busca.toLowerCase())
  )


  function alternarFavorita(id) {
    if (favoritas.includes(id)) {
      setFavoritas(favoritas.filter( favorito => favorito !== id))
    } else {
    setFavoritas([...favoritas, id])
    }
  }


  let conteudo

  if (carregando) {
    conteudo = <Carregando />
  } else if (erro) {
    conteudo = <MensagemErro texto="Não foi possível carregar as receitas." />
  } else if (visiveis.length === 0) {
    conteudo = <ListaVazia busca={busca} />
  } else {
    conteudo = (
      <div className="grade">
        {visiveis.map((receita) => (
          <CartaoReceita
            key={receita.id}
            nome={receita.name}
            foto={receita.image}
            cozinha={receita.cuisine}
            minutos={receita.prepTimeMinutes + receita.cookTimeMinutes}
            dificuldade={receita.difficulty}
            porcoes={receita.servings}
            nota={receita.rating}
            favorita={favoritas.includes(receita.id)}
            aoFavoritar={() => alternarFavorita(receita.id)}
          />
        ))}
      </div>
    )
  }

  return (
    <>
      <Cabecalho />

      <main className="conteudo">
        <CampoBusca valor={busca} aoMudar={setBusca} />
        <Cabecalho totalFavoritas={favoritas.length}/>
        {conteudo}
      </main>

      <Rodape autor="Matheus Moreira" />
    </>
  )
}

export default App
