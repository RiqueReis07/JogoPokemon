import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; //permite fzr  as requisicoes http para a API
import {inject} from '@angular/core'; //permite injetar o HttpClient no serviço Poke
import {forkJoin, map} from 'rxjs'; //forkjoin permite dois pedidos simultâneos e map permite transformar a resposta da API em um objeto do tipo PokemonCard
import {PokeApiResponse, PokemonCard} from '../models/pokemon.model';//exporta as interfaces do models

@Injectable({ providedIn: 'root' })
export class Poke {
  private http = inject(HttpClient);
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

getRandomId(): number {
  return Math.floor(Math.random() * 151) + 1;
} //sorteia de 1 a 151 (primeira geracao)
getPokemonById(id: number) {
  return this.http.get<PokeApiResponse>(`${this.apiUrl}/${id}`).pipe(
    map((response: PokeApiResponse) => {
      const pokemonCard: PokemonCard = {
        id: response.id,
        name: response.name,
        image: response.sprites.other['official-artwork'].front_default,
        types: response.types.map(typeInfo => typeInfo.type.name),
        hp: this.getStatValue(response.stats, 'hp'),
        attack: this.getStatValue(response.stats, 'attack'),
        defense: this.getStatValue(response.stats, 'defense'),
        'special-attack': this.getStatValue(response.stats, 'special-attack'),
        'special-defense': this.getStatValue(response.stats, 'special-defense'),
        speed: this.getStatValue(response.stats, 'speed')
      };//transforma a resposta da API em um objeto PokemonCard
      return pokemonCard;
    })
  );
}
  getStatValue(stats: { base_stat: number; stat: { name: string } }[], statName: string): number {
    const stat = stats.find(s => s.stat.name === statName);
    return stat ? stat.base_stat : 0;
  }//retorna o valor dos status, qual é o status e se for undefined retorna 0
  getRandomPokemonPair() {
    const Id1 = this.getRandomId();
    let Id2 = this.getRandomId();
    while (Id2 === Id1) {
      Id2 = this.getRandomId();
    }
    return forkJoin([this.getPokemonById(Id1), this.getPokemonById(Id2)]);
  }//pega dois ids aleatorios ve se nao sao iguais e retornam num array de dois pokemons
  // o forjkoin faz com que isso aconteca simultaneamente
}