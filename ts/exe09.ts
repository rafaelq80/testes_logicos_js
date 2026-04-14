console.log("=== TESTES DE VALIDAÇÃO DA PIRÂMIDE ===\n");

// Teste 1: Pirâmide pequena com 3 andares
console.log("Teste 1 - Pirâmide com 3 andares:");
let numeroAndares: number = 3;
imprimirPiramide(numeroAndares);
console.log();

// Teste 2: Pirâmide média com 5 andares
console.log("Teste 2 - Pirâmide com 5 andares:");
numeroAndares = 5;
imprimirPiramide(numeroAndares);
console.log();

// Teste 3: Pirâmide grande com 7 andares
console.log("Teste 3 - Pirâmide com 7 andares:");
numeroAndares = 7;
imprimirPiramide(numeroAndares);

function imprimirPiramide(numeroAndares: number): void {
    // Laço externo: controla cada andar da pirâmide (de cima para baixo)
    // Itera de 1 até numeroAndares, onde cada iteração representa um andar
    for (let andar: number = 1; andar <= numeroAndares; andar++) {
        // Em JS não há System.out.print() sem quebra de linha;
        // montamos a linha completa em uma string antes de exibir com console.log()
        let linha: string = '';

        // Laço interno 1: Adiciona espaços à esquerda para centralização
        // Quantidade de espaços = (numeroAndares - andar)
        // Andar 1: n-1 espaços | Andar 2: n-2 espaços | Último andar: 0 espaços
        for (let espacos: number = 0; espacos < numeroAndares - andar; espacos++) {
            linha += ' ';
        }

        // Laço interno 2: Adiciona os asteriscos do andar
        // Quantidade de asteriscos = (2 × andar - 1)
        // Progressão ímpar: 1, 3, 5, 7... mantém a simetria da pirâmide
        for (let asteriscos: number = 0; asteriscos < 2 * andar - 1; asteriscos++) {
            linha += '*';
        }

        // console.log() imprime a linha com quebra de linha no final
        console.log(linha);
    }
}