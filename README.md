<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

# ♠️ Poker Hand Evaluation API

This project provides a RESTful backend API for simulating poker games. It supports the creation of decks, shuffling, managing games, drawing hands, and evaluating multiple hands based on standard 5-card poker rules.

---

## 🚀 Features

- Create and manage 52-card decks of cards
- Shuffle decks of cards
- Create games using unique decks
- Draw 5-card hands from decks in a game
- Evaluate N hands in a game and determine the winner(s)
- RESTful API with clear separation of concerns

---

## 📦 Entities

- **Deck**: A standard 52-card deck. Can be shuffled.
- **Game**: Represents a game session tied to a specific deck.
- **Hand**: A 5-card draw, created within a game.

---

## 🛣️ REST API Overview

### Swagger
Swagger documentation is set up at this project. You can access it at [localhost:3000/api](localhost:3000/api) when the application is up and running.

### ER Diagram
![ER Diagram](public/images/er-diagram.png)

### Sequence Diagram
![Sequence Diagram](public/images/sequence-diagram.png)

### Decks

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/decks` | Create a new unshuffled deck |
| `POST` | `/decks?shuffled=true` | Create a new shuffled deck |
| `PATCH` | `/decks/{deck_id}/shuffle` | Shuffle the deck |
| `GET` | `/decks/{deck_id}` | Get deck info |

### Games

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/games` | Create a new game using a deck |
| `GET` | `/games/{game_id}` | Get game info |

### Hands

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/games/{game_id}/hands` | Draw a 5-card hand from the game's deck |
| `GET` | `/games/{game_id}/hands` | List all hands in the game |

### Evaluation

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/games/{game_id}/evaluation` | Get evaluation of all hands and determine winners |

---

## 🔍 Poker Hand Ranking

The following standard 5-card poker hand ranks are supported, in increasing strength:

1. High Card  
2. One Pair  
3. Two Pair  
4. Three of a Kind  
5. Straight  
6. Flush  
7. Full House  
8. Four of a Kind  
9. Straight Flush  
10. Royal Flush

Tie-breakers are resolved using high card rules and kickers.

---

## ⚠️ Error Handling

All errors follow a standard JSON structure:

```json
{
  "error": "ErrorCode",
  "statusCode": 4xx,
  "message": "Descriptive message"
}
```

## Project setup (using Docker)

```bash
$ docker compose build
```

## Running the project

```bash
$ docker compose up
```

This should build and run the Postgres database at Port 5432 and the application at Port 3000

## Project setup (running locally)

```bash
$ yarn install
```

## Compile and run the project

```bash
# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

## Run tests

```bash
# unit tests
$ yarn run test

# test coverage
$ yarn run test:cov
```

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
