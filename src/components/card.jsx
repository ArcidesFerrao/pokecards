import { useEffect, useState } from "react";

export default function PokeCard({url, onClick}) {

  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [types, setTypes] = useState([])

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const res = await fetch(url);
        const data = await res.json();
        setPokemon(data)
        setTypes(data.types)
      } catch(err) {
        console.error("Failed to load pokeon", err)
      } finally {
        setLoading(false)
      }
    }

    fetchPokemon();
  }, [url])

  if (loading) {
    return <h2>Loading...</h2>
  }
  return (
    <section onClick={() => onClick(pokemon.name)} >
      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        width={200}
        height={200}
      />
      <h2>Name: {pokemon.name}</h2>
      {
        types.length > 1 && <div className="flex gap-2 flex-row">{types.map((typeInfo) => (
          <p key={typeInfo.slot}>{typeInfo.type.name}</p>
        ))}
         </div>
      }
    </section>
  );
}
