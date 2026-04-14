console.log("=== TESTES DE VALIDAÇÃO DE NÚMEROS PALÍNDROMOS ===\n");

// Teste 1: Número palíndromo simétrico
let numero = 1221;
let ehPalindromo = verificarSeEhPalindromo(numero);
console.log(`Teste 1 - Número: ${numero} | É palíndromo? ${ehPalindromo}`);
console.log("  Esperado: true (1221 lido ao contrário = 1221)\n");

// Teste 2: Número palíndromo de um dígito
numero = 7;
ehPalindromo = verificarSeEhPalindromo(numero);
console.log(`Teste 2 - Número: ${numero} | É palíndromo? ${ehPalindromo}`);
console.log("  Esperado: true (todos os números de 1 dígito são palíndromos)\n");

// Teste 3: Número NÃO palíndromo
numero = 1234;
ehPalindromo = verificarSeEhPalindromo(numero);
console.log(`Teste 3 - Número: ${numero} | É palíndromo? ${ehPalindromo}`);
console.log("  Esperado: false (1234 ao contrário = 4321)\n");

// Teste 4: Número negativo
numero = -121;
ehPalindromo = verificarSeEhPalindromo(numero);
console.log(`Teste 4 - Número: ${numero} | É palíndromo? ${ehPalindromo}`);
console.log("  Esperado: false (números negativos não são palíndromos)\n");

function verificarSeEhPalindromo(numero: number) {
    // Passo 1: Validação de números negativos
    // Números negativos NUNCA são palíndromos porque o sinal '-' aparece apenas no início
    // Exemplo: -121 ao contrário seria "121-" (inválido)
    if (numero < 0) {
        return false;
    }

    // Passo 2: Conversão do número para String
    // String() converte o número para sua representação em texto
    // Facilita a comparação caractere por caractere (dígito por dígito)
    // Exemplo: 1221 → "1221"
    const numeroComoTexto = String(numero);

    // Passo 3: Inicialização dos dois ponteiros
    // Ponteiro esquerdo: começa no primeiro dígito (índice 0)
    // Ponteiro direito: começa no último dígito (índice length - 1)
    // Exemplo: "1221" → esquerda=0 (primeiro '1'), direita=3 (último '1')
    let ponteiroEsquerda = 0;
    let ponteiroDireita = numeroComoTexto.length - 1;

    // Passo 4: Comparação simétrica com dois ponteiros
    // Enquanto os ponteiros não se cruzarem, compara os dígitos
    while (ponteiroEsquerda < ponteiroDireita) {
        // Em JS, acessamos caracteres da string com [] ou charAt()
        // Se os dígitos forem diferentes, o número NÃO é palíndromo
        // Exemplo em "1221":
        //   Iteração 1: compara '1' (pos 0) com '1' (pos 3) → iguais, continua
        //   Iteração 2: compara '2' (pos 1) com '2' (pos 2) → iguais, continua
        if (numeroComoTexto[ponteiroEsquerda] !== numeroComoTexto[ponteiroDireita]) {
            return false;
        }

        ponteiroEsquerda++;
        ponteiroDireita--;
    }

    // Passo 5: Todos os dígitos foram comparados e são iguais → é palíndromo
    return true;
}