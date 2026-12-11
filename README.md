# PokéGame — Higher or Lower

Jogo web interativo no estilo *Higher or Lower* desenvolvido com **Angular** e consumindo dados em tempo real da **PokéAPI**.

🔗 **Jogue online agora:** [https://riquereis07.github.io/JogoPokemon/](https://riquereis07.github.io/JogoPokemon/)

## Como funciona

1. A cada rodada, dois Pokémon aleatórios da 1ª geração (IDs 1 a 151) são sorteados simultaneamente junto com um atributo base (`HP`, `Attack`, `Defense`, `Special Attack`, `Special Defense` ou `Speed`).
2. Os valores dos atributos ficam ocultos (`???`) e o jogador deve clicar no Pokémon que acredita ter o maior valor naquele atributo.
3. Ao escolher, os valores são revelados:
   - **Vitória:** +1 ponto na sequência atual (com persistência automática de recorde via `localStorage`).
   - **Empate:** mantém a sequência atual.
   - **Derrota:** zera a pontuação da rodada.

## Tecnologias e Conceitos Aplicados

- **Angular 22** (Standalone Components, `inject()`, e nova sintaxe de templates `@if` / `@for`)
- **TypeScript** (Interfaces e tipagem estrita para contratos de dados da API)
- **RxJS** (`forkJoin` para requisições HTTP paralelas e `map` para transformação de dados)
- **PokéAPI** (Consumo de API REST via `HttpClient`)
- **Máquina de Estados** (Controle de fluxo da interface entre `loading`, `guessing` e `revealed`)
- **Deploy** (Build de produção e publicação automatizada no GitHub Pages via `angular-cli-ghpages`)

## Como rodar o projeto localmente

```bash
# 1. Clone o repositório
git clone [https://github.com/RiqueReis07/JogoPokemon.git](https://github.com/RiqueReis07/JogoPokemon.git)

# 2. Acesse a pasta do projeto
cd JogoPokemon

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
ng serve
```

Acesse `http://localhost:4200/` no navegador.

<p align="center">
  <img src="https://media.tenor.com/hMQgeiW1JsYAAAAi/shiny-gengar-ig.gif" width="180" />
  <img src="https://media.tenor.com/hMQgeiW1JsYAAAAi/shiny-gengar-ig.gif" width="180" />
  <img src="https://media.tenor.com/hMQgeiW1JsYAAAAi/shiny-gengar-ig.gif" width="180" />
  <img src="https://media.tenor.com/hMQgeiW1JsYAAAAi/shiny-gengar-ig.gif" width="180" />
</p>