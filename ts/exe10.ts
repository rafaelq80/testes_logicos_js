console.log("=== TESTES DE VALIDAÇÃO DA SOMA DOS DÍGITOS DE UMA STRING ===\n");

// Teste 1: String com letras e números intercalados
console.log("Teste 1 - Letras e números intercalados:");
let caracteresValidar: string = "a1b2c3";
let validacaoSoma: number = somarDigitosDaString(caracteresValidar);
console.log(`  String: "${caracteresValidar}"`);
console.log(`  Soma dos dígitos: ${validacaoSoma}`);
console.log("  Esperado: 6 (1 + 2 + 3)\n");

// Teste 2: String apenas com números
console.log("Teste 2 - Apenas números:");
caracteresValidar = "12345";
validacaoSoma = somarDigitosDaString(caracteresValidar);
console.log(`  String: "${caracteresValidar}"`);
console.log(`  Soma dos dígitos: ${validacaoSoma}`);
console.log("  Esperado: 15 (1 + 2 + 3 + 4 + 5)\n");

// Teste 3: String apenas com letras
console.log("Teste 3 - Apenas letras (sem dígitos):");
caracteresValidar = "abcdef";
validacaoSoma = somarDigitosDaString(caracteresValidar);
console.log(`  String: "${caracteresValidar}"`);
console.log(`  Soma dos dígitos: ${validacaoSoma}`);
console.log("  Esperado: 0 (nenhum dígito)\n");

// Teste 4: String com símbolos e espaços
console.log("Teste 4 - Com símbolos, espaços e pontuação:");
caracteresValidar = "Preço: R$ 1.500,00!";
validacaoSoma = somarDigitosDaString(caracteresValidar);
console.log(`  String: "${caracteresValidar}"`);
console.log(`  Soma dos dígitos: ${validacaoSoma}`);
console.log("  Esperado: 6 (1 + 5 + 0 + 0 + 0 + 0)\n");

// Teste 5: String vazia
console.log("Teste 5 - String vazia:");
caracteresValidar = "";
validacaoSoma = somarDigitosDaString(caracteresValidar);
console.log(`  String: "${caracteresValidar}"`);
console.log(`  Soma dos dígitos: ${validacaoSoma}`);
console.log("  Esperado: 0 (string vazia)\n");

// Teste 6: String com dígito zero
console.log("Teste 6 - Com dígitos zero:");
caracteresValidar = "a0b0c0";
validacaoSoma = somarDigitosDaString(caracteresValidar);
console.log(`  String: "${caracteresValidar}"`);
console.log(`  Soma dos dígitos: ${validacaoSoma}`);
console.log("  Esperado: 0 (0 + 0 + 0)\n");

function somarDigitosDaString(caracteresValidar: string): number {
    // Passo 1: Inicialização do acumulador
    // Variável que armazenará a soma total dos dígitos encontrados
    let somaTotal: number = 0;

    // Passo 2: Percorre cada caractere da string
    // Loop tradicional com índice: acessa cada posição da string
    for (let indice: number = 0; indice < caracteresValidar.length; indice++) {
        const caractereAtual: string = caracteresValidar[indice];

        // Passo 3: Verifica se o caractere é um dígito numérico
        // Em JS não há Character.isDigit(); usamos a expressão regular /\d/
        // /\d/ equivale a [0-9]: verifica se o caractere é um dígito de 0 a 9
        // .test() retorna true ou false
        // Exemplos: '5' → true, 'a' → false, ' ' → false, '@' → false
        if (/\d/.test(caractereAtual)) {
            // Passo 4: Conversão de caractere dígito para valor numérico
            // Number() converte a string '7' para o número 7
            // Alternativa usando a mesma técnica do Java com charCodeAt():
            //   caractereAtual.charCodeAt(0) - '0'.charCodeAt(0)
            //   → '7'.charCodeAt(0) = 55 | '0'.charCodeAt(0) = 48 | 55 - 48 = 7
            // Number() é mais idiomático e legível em JS
            somaTotal += Number(caractereAtual);
        }
        // Se não for dígito, simplesmente ignora e continua para o próximo caractere
    }

    // Passo 5: Retorna a soma total acumulada
    // Se nenhum dígito foi encontrado, somaTotal permanece 0
    return somaTotal;
}