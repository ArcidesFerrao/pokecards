export async function loadPokemons() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=9");
  const data = await response.json();

  //   const detailed = await Promise.all(
  //     data.results.map(async (pokemon) => {
  //       const res = await fetch(pokemon.url);
  //       return res.json();
  //     })
  //   );

  //   console.log(detailed);

  //   return detailed;

  return data.results;
}
