import { Component, signal, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Poke } from './services/poke';
import {PokemonCard,StatType} from './models/pokemon.model';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit { // implementa a interface OnInit para usar o ngOnInit
  protected readonly title = signal('poke-game');
  private pokeService = inject(Poke);
  private cdr = inject(ChangeDetectorRef);
  pokemonA?: PokemonCard;
  pokemonB?: PokemonCard;
  currentStat: StatType = 'attack'; // inicia com attack, mas sera alterado por um stat aleatorio quando iniciar o round
  readonly statsList: StatType[] = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
  gameState: 'loading' | 'guessing' | 'revealed' = 'loading';
  score = 0;
  highScore = 0;
  lastResult: 'win' | 'lose' | 'tie' | null = null;
  ngOnInit(): void { //funcao chamada quando o component é inicializado (muito parecido com o load do windowsforms em C#) pega o recorde salvo no storage
    const savedHighScore = localStorage.getItem('highScore');
    if (savedHighScore) {
      this.highScore = Number(savedHighScore);
    }
    this.startNewRound(); // inicia o round
  }

  startNewRound(): void {
    this.gameState = 'loading';
    this.lastResult = null;
    const randomStat = Math.floor(Math.random() * this.statsList.length);
    this.currentStat = this.statsList[randomStat];
    this.pokeService.getRandomPokemonPair().subscribe(([pokemonA, pokemonB]) => { // junta o par de numeros aleatorios e pega os pokemons correspondentes, depois transforma em um objeto PokemonCard
      this.pokemonA = pokemonA;
      this.pokemonB = pokemonB;
      this.gameState = 'guessing';
      this.cdr.detectChanges(); // nao inicia o round ate carregar os dois pokemons
    })
};
  guessChoice(choice: 'A' | 'B'): void { // da a opcao de escolher entre o pokemon A ou B
    if (this.gameState !== 'guessing' || !this.pokemonA || !this.pokemonB) return; // se nao estiver em guessing ou nao tiver carregado os pokemons, nao faz nada
    const statA = this.pokemonA[this.currentStat];
    const statB = this.pokemonB[this.currentStat];
    this.gameState = 'revealed';

    if (statA === statB) {
      this.lastResult = 'tie';
    } else if ((choice === 'A' && statA > statB) || (choice === 'B' && statB > statA)) {
      this.lastResult = 'win';
      this.score++;

      if (this.score > this.highScore) { // atualiza e salva o recorde se bater o anterior
        this.highScore = this.score;
        localStorage.setItem('highScore', String(this.highScore)); // salva o recorde no storage
      }
    } else {
      this.lastResult = 'lose';
      this.score = 0;
    }
  };
}