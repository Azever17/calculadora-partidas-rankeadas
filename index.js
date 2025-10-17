// Função principal para calcula o saldo e o nível do jogador 

function calcularRankeadas(vitorias, derrotas) {
    // Cálculo do saldo 
    let saldoVitorias = vitorias - derrotas
    let nivel = ""

    // Estrutura de decisão para determinar o nivel
    if (vitorias < 10){
        nivel = "Ferro"
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze"
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata"
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro"
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante"
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário"
    } else if (vitorias >= 101) {
        nivel = "Imortal"
    }

    // Retorna o resultado
    return {saldoVitorias, nivel}

}

// Função para exibir o resultado
function exibirResultado(vitorias, derrotas) {
    const resultado = calcularRankeadas(vitorias, derrotas)
    console.log(
        `O Herói tem de saldo de ${resultado.saldoVitorias} e está no nivel ${resultado.nivel}`
    )
}

// Exemplo de uso:
exibirResultado(110,25)     // Saldo: 85,Nível: Imortal
exibirResultado(25, 10);    // Saldo: 15,Nível: Prata
exibirResultado(65, 20);    // Saldo: 45, Nível: Ouro  
exibirResultado(92, 13);    // Saldo: 79, Nível: Lendário
exibirResultado(5, 15);     // Saldo: -10, Nível: Ferro