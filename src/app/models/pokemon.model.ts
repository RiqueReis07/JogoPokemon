export type StatType = 'hp' | 'attack' | 'defense' | 'special-attack' | 'special-defense' | 'speed'; // indica os status que um pokemon pode ter
export interface PokemonCard {
  id: number;
  name: string;
  image: string;
  types: string[];
  hp: number;
attack: number;
defense: number;
'special-attack': number;
'special-defense': number;
speed: number;
} //modelo de card que vai pro jogo, com os atributos que vao ser exibidos na tela
export interface PokeApiResponse {
  id: number;
  name: string;
  sprites: { other: { 'official-artwork': { front_default: string } } };
  stats: { base_stat: number; stat: { name: string } }[];
  types: { type: { name: string } }[];
} // indica a resposta da API do PokeAPI, percorrendo um caminho menor 