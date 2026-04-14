console.log("=== TESTES DE VALIDAÇÃO CHECAR PAR COM A MENOR DIFERENÇA ===\n");

// Teste 1: Múltiplos pares possíveis
let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let alvo = 10;
let par = encontrarParComMenorDiferenca(numeros, alvo);
console.log(`Teste 1 - Array: [${numeros}] | Alvo: ${alvo}`);
console.log(`  Resultado: [${par}]`);
console.log("  Esperado: [4, 6] (diferença = 2, outros pares: [1,9]=8, [2,8]=6, [3,7]=4)\n");

// Teste 2: Par com números próximos
numeros = [5, 10, 15, 20, 25];
alvo = 30;
par = encontrarParComMenorDiferenca(numeros, alvo);
console.log(`Teste 2 - Array: [${numeros}] | Alvo: ${alvo}`);
console.log(`  Resultado: [${par}]`);
console.log("  Esperado: [10, 20] (diferença = 10, outro par: [5,25]=20)\n");

// Teste 3: Apenas um par possível
numeros = [1, 3, 5, 7];
alvo = 8;
par = encontrarParComMenorDiferenca(numeros, alvo);
console.log(`Teste 3 - Array: [${numeros}] | Alvo: ${alvo}`);
console.log(`  Resultado: [${par}]`);
console.log("  Esperado: [3, 5] (par com menor diferença)\n");

// Teste 4: Array não ordenado
numeros = [10, 2, 8, 4, 6, 12];
alvo = 14;
par = encontrarParComMenorDiferenca(numeros, alvo);
console.log(`Teste 4 - Array: [10, 2, 8, 4, 6, 12] | Alvo: ${alvo}`);
console.log(`  Resultado: [${par}]`);
console.log("  Esperado: [6, 8] (diferença = 2, outros pares: [2,12]=10, [4,10]=6)\n");

// Teste 5: Números negativos
numeros = [-5, -2, 0, 3, 7, 10];
alvo = 5;
par = encontrarParComMenorDiferenca(numeros, alvo);
console.log(`Teste 5 - Array: [${numeros}] | Alvo: ${alvo}`);
console.log(`  Resultado: [${par}]`);
console.log("  Esperado: [-2, 7] (diferença = 9, outros pares: [-5,10]=15)\n");

function encontrarParComMenorDiferenca(numeros: number[], alvo: number) {
    // Passo 1: Ordena o array para viabilizar a técnica dos dois ponteiros
    // Em JS, sort() sem comparador ordena como string; o comparador numérico é obrigatório
    // (a, b) => a - b garante ordenação crescente de números
    numeros.sort((a, b) => a - b);

    const melhorPar = [0, 0];

    // Inicializa com o maior valor seguro em JS: Number.MAX_SAFE_INTEGER
    // Garante que qualquer diferença válida encontrada será menor
    let menorDiferenca = Number.MAX_SAFE_INTEGER;

    // Passo 2: Inicializa os dois ponteiros
    let ponteiroEsquerda = 0;
    let ponteiroDireita = numeros.length - 1;

    // Passo 3: Percorre o array movendo os ponteiros estrategicamente
    while (ponteiroEsquerda < ponteiroDireita) {
        const somaAtual = numeros[ponteiroEsquerda] + numeros[ponteiroDireita];

        // Math.abs() calcula o valor absoluto
        const diferencaAtual = Math.abs(numeros[ponteiroEsquerda] - numeros[ponteiroDireita]);

        // Caso 1: Encontramos um par cuja soma é igual ao alvo
        if (somaAtual === alvo) {
            if (diferencaAtual < menorDiferenca) {
                menorDiferenca = diferencaAtual;
                melhorPar[0] = numeros[ponteiroEsquerda];
                melhorPar[1] = numeros[ponteiroDireita];
            }
            // Move o ponteiro direito para continuar buscando pares com diferença menor
            ponteiroDireita--;

        // Caso 2: A soma atual é menor que o alvo → move esquerda para aumentar a soma
        } else if (somaAtual < alvo) {
            ponteiroEsquerda++;

        // Caso 3: A soma atual é maior que o alvo → move direita para diminuir a soma
        } else {
            ponteiroDireita--;
        }
    }

    return melhorPar;
}