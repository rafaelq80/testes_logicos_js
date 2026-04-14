console.log("=== TESTES DE VALIDAÇÃO DA CIFRA DE CESAR SIMPLES ===\n");

// Teste 1: Exemplo básico - deslocamento simples
let texto = "abc";
let deslocamento = 3;
let resultado = aplicarCifraDeCesar(texto, deslocamento);
console.log(`Teste 1 - Texto: "${texto}" | Deslocamento: ${deslocamento} | Resultado: "${resultado}"`);
console.log('  Esperado: "def"\n');

// Teste 2: Wrap-around (volta ao início do alfabeto)
texto = "xyz";
deslocamento = 3;
resultado = aplicarCifraDeCesar(texto, deslocamento);
console.log(`Teste 2 - Texto: "${texto}" | Deslocamento: ${deslocamento} | Resultado: "${resultado}"`);
console.log('  Esperado: "abc" (wrap-around)\n');

// Teste 3: Maiúsculas e minúsculas
texto = "Hello World";
deslocamento = 5;
resultado = aplicarCifraDeCesar(texto, deslocamento);
console.log(`Teste 3 - Texto: "${texto}" | Deslocamento: ${deslocamento} | Resultado: "${resultado}"`);
console.log('  Esperado: "Mjqqt Btwqi" (mantém case e espaço)\n');

// Teste 4: Com números e pontuação
texto = "Java 2025!";
deslocamento = 1;
resultado = aplicarCifraDeCesar(texto, deslocamento);
console.log(`Teste 4 - Texto: "${texto}" | Deslocamento: ${deslocamento} | Resultado: "${resultado}"`);
console.log('  Esperado: "Kbwb 2025!" (números e símbolos inalterados)\n');

// Teste 5: Deslocamento maior que 26
texto = "abc";
deslocamento = 29;
resultado = aplicarCifraDeCesar(texto, deslocamento);
console.log(`Teste 5 - Texto: "${texto}" | Deslocamento: ${deslocamento} (29 mod 26 = 3) | Resultado: "${resultado}"`);
console.log('  Esperado: "def" (normalização do deslocamento)\n');

function aplicarCifraDeCesar(texto: string, deslocamento: number) {
    // Passo 1: Usa um array para construção eficiente da string resultado
    const caracteresCifrados = [];

    // Passo 2: Normaliza o deslocamento para o intervalo válido [0-25]
    // Exemplo: deslocamento de 29 equivale a 3 (29 % 26 = 3)
    // Isso garante que deslocamentos grandes funcionem corretamente
    deslocamento = deslocamento % 26;

    // Passo 3: Processa cada caractere individualmente
    for (let indice = 0; indice < texto.length; indice++) {
        const caractereAtual = texto[indice];

        // charCodeAt() retorna o código Unicode do caractere
        const codigo = texto.charCodeAt(indice);

        // Caso 1: Caractere é uma letra MINÚSCULA (a-z)
        // Códigos Unicode: 'a'=97 até 'z'=122
        if (codigo >= 97 && codigo <= 122) {
            let codigoDeslocado = codigo + deslocamento;

            // Implementa wrap-around: se ultrapassar 'z' (122), volta ao início
            // Exemplo: 'z' (122) + 2 = 124 → 124 - 26 = 98 ('b')
            if (codigoDeslocado > 122) {
                codigoDeslocado -= 26;
            }

            // String.fromCharCode() converte código numérico de volta para caractere
            caracteresCifrados.push(String.fromCharCode(codigoDeslocado));
        }

        // Caso 2: Caractere é uma letra MAIÚSCULA (A-Z)
        // Códigos Unicode: 'A'=65 até 'Z'=90
        else if (codigo >= 65 && codigo <= 90) {
            let codigoDeslocado = codigo + deslocamento;

            // Wrap-around para maiúsculas
            // Exemplo: 'Z' (90) + 3 = 93 → 93 - 26 = 67 ('C')
            if (codigoDeslocado > 90) {
                codigoDeslocado -= 26;
            }

            caracteresCifrados.push(String.fromCharCode(codigoDeslocado));
        }

        // Caso 3: Não é letra (número, espaço, pontuação, etc.)
        // Mantém o caractere original sem alteração
        else {
            caracteresCifrados.push(caractereAtual);
        }
    }

    // Passo 4: Une o array em uma string e retorna
    return caracteresCifrados.join('');
}