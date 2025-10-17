# Calculadora de Partidas Rankeadas

Projeto simples em JavaScript que calcula o **nível de um jogador** com base no número de vitórias e derrotas em partidas rankeadas.

---

## Funcionalidade

A função principal `exibirResultado(vitorias, derrotas)`:

- Calcula o saldo de partidas: `vitorias - derrotas`.  
- Determina o **nível do jogador** de acordo com o número de vitórias:

| Vitórias | Nível       |
|----------|------------|
| 0-9      | Ferro      |
| 11-24    | Bronze     |
| 25-49    | Prata      |
| 50-74    | Ouro       |
| 75-99    | Diamante   |
| 100+     | Imortal    |

- Exibe no console o **saldo** e o **nível**.

---

## Como usar

1. Abra o arquivo `index.js`.  
2. Chame a função passando o número de vitórias e derrotas:

```javascript
exibirResultado(110, 25)  // Saldo: 85, Nível: Imortal
exibirResultado(25, 10)   // Saldo: 15, Nível: Prata
exibirResultado(65, 20)   // Saldo: 45, Nível: Ouro
exibirResultado(92, 13)   // Saldo: 79, Nível: Lendário
exibirResultado(5, 15)    // Saldo: -10, Nível: Ferro
