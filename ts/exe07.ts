console.log("=== TESTES DE VALIDAÇÃO PARA ENCONTRAR O SEGUNDO MAIOR NÚMERO ===\n");

// Teste 1: Array crescente simples
console.log("Teste 1 - Array crescente:");
let numerosInteiros: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let segundoMaior: number = encontrarSegundoMaiorNumero(numerosInteiros);
console.log("  Array: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]");
console.log(`  Segundo maior número: ${segundoMaior}`);
console.log("  Esperado: 9 (maior=10, segundo=9)\n");

// Teste 2: Array desordenado
console.log("Teste 2 - Array desordenado:");
numerosInteiros = [15, 3, 42, 8, 23, 42, 7, 16];
segundoMaior = encontrarSegundoMaiorNumero(numerosInteiros);
console.log("  Array: [15, 3, 42, 8, 23, 42, 7, 16]");
console.log(`  Segundo maior número: ${segundoMaior}`);
console.log("  Esperado: 23 (maior=42, segundo=23)\n");

// Teste 3: Array com números duplicados no topo
console.log("Teste 3 - Números duplicados no topo:");
numerosInteiros = [100, 100, 50, 75, 100];
segundoMaior = encontrarSegundoMaiorNumero(numerosInteiros);
console.log("  Array: [100, 100, 50, 75, 100]");
console.log(`  Segundo maior número: ${segundoMaior}`);
console.log("  Esperado: 75 (maior=100, segundo=75, ignora duplicatas)\n");

// Teste 4: Apenas dois elementos distintos
console.log("Teste 4 - Apenas dois elementos:");
numerosInteiros = [5, 10];
segundoMaior = encontrarSegundoMaiorNumero(numerosInteiros);
console.log("  Array: [5, 10]");
console.log(`  Segundo maior número: ${segundoMaior}`);
console.log("  Esperado: 5 (maior=10, segundo=5)\n");

// Teste 5: Todos os números iguais
console.log("Teste 5 - Todos os números iguais:");
numerosInteiros = [7, 7, 7, 7];
segundoMaior = encontrarSegundoMaiorNumero(numerosInteiros);
console.log("  Array: [7, 7, 7, 7]");
console.log(`  Segundo maior número: ${segundoMaior}`);
console.log("  Esperado: 7 (não há segundo maior distinto)\n");

// Teste 6: Array com números negativos
console.log("Teste 6 - Com números negativos:");
numerosInteiros = [-10, -5, -20, -3, -15];
segundoMaior = encontrarSegundoMaiorNumero(numerosInteiros);
console.log("  Array: [-10, -5, -20, -3, -15]");
console.log(`  Segundo maior número: ${segundoMaior}`);
console.log("  Esperado: -5 (maior=-3, segundo=-5)\n");

function encontrarSegundoMaiorNumero(numerosInteiros: number[]): number {
    // Passo 1: Validação de entrada
    // Em JS, lançamos Error (equivalente ao IllegalArgumentException do Java)
    if (!numerosInteiros || numerosInteiros.length < 2) {
        throw new Error(
            `Array precisa ter pelo menos dois elementos. ` +
            `Recebido: ${!numerosInteiros ? 'null' : `array com ${numerosInteiros.length} elemento(s)`}`
        );
    }

    // Passo 2: Inicialização das variáveis de rastreamento
    // -Infinity em JS é equivalente ao Integer.MIN_VALUE do Java
    // Garante que qualquer número real do array será maior na primeira comparação
    let maiorNumero: number = -Infinity;
    let segundoMaiorNumero: number = -Infinity;

    // Passo 3: Percorre o array uma única vez
    // for...of é o equivalente ao enhanced for (for-each) do Java
    for (const numeroAtual of numerosInteiros) {

        // Situação 1: Encontramos um novo MAIOR número
        if (numeroAtual > maiorNumero) {
            // Antes de atualizar o maior, salvamos o valor atual
            // O antigo "maior" se torna o "segundo maior"
            // Exemplo: maior=5, numeroAtual=10 → segundoMaior=5, maior=10
            segundoMaiorNumero = maiorNumero;
            maiorNumero = numeroAtual;

        // Situação 2: Encontramos um novo SEGUNDO MAIOR número
        // O número é maior que o segundo atual, mas não é igual ao maior (ignora duplicatas)
        } else if (numeroAtual > segundoMaiorNumero && numeroAtual !== maiorNumero) {
            segundoMaiorNumero = numeroAtual;
        }

        // Situação 3: O número não altera nada (implícita, sem else)
    }

    // Passo 4: Tratamento de caso especial - todos os números são iguais
    // Se segundoMaiorNumero ainda é -Infinity, não foi encontrado um segundo distinto
    // O operador ternário funciona igual ao Java: condição ? valorTrue : valorFalse
    return (segundoMaiorNumero === -Infinity) ? maiorNumero : segundoMaiorNumero;
}