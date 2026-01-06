import { useEffect, useState } from 'react'
// import { loadPokemons } from './actions/loadPokemons.js'
import PokeCard from './components/card.jsx'
import './App.css'
import Score from './components/score.jsx';

function App() {

  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true)
  const [score, setScore] = useState(0)
  const [topScore, setTopScore] = useState(0)
  const [clickedCards, setClickedCards] = useState([])

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=9")
      .then((response) => response.json())
      .then((data) => {
        setPokemons(data.results);
        setLoading(false);
      }).catch((error) => {
        console.error("Error fetching pokemons:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading Cards...</h2>
  }

  const shuffleCards = () => {
    setPokemons(prev => [...prev].sort(() => Math.random() - 0.5))
  }

  const handleCardClick = (pokeName) => {
    if (clickedCards.includes(pokeName)) {
      if (score > topScore) {
        setTopScore(score)
      }
      setScore(0)
      setClickedCards([])
    } else {
      const newScore = score + 10;
      setScore(newScore)
      setClickedCards(prev => [...prev, pokeName])

      if (newScore > topScore) {
        setTopScore(newScore)
      }

      shuffleCards()
    }
  }


  return (
    <main className='w-full flex flex-column'>
      <Score score={score} topScore={topScore} />
      <ul className='flex flex-wrap gap-2 list-none justify-center p-0'>
        {pokemons.map((pokemon, index) => (
          <li key={index}>
            <PokeCard
              url={pokemon.url}
              onClick={handleCardClick}
            />
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
