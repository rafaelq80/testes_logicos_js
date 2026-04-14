console.log("=== TESTES DE VALIDAÇÃO DE INVERSÃO DE PALAVRAS ===\n");

// Teste 1: Frase comum com múltiplas palavras
let fraseOriginal = "Javascript é uma Linguagem de Programação";
let fraseInvertida = inverterOrdemDasPalavras(fraseOriginal);
console.log(`Teste 1 - Frase original: "${fraseOriginal}"`);
console.log(`  Frase invertida: "${fraseInvertida}"`);
console.log('  Esperado: "Programação de Linguagem uma é Javascript"\n');

// Teste 2: Frase simples com duas palavras
fraseOriginal = "Olá mundo";
fraseInvertida = inverterOrdemDasPalavras(fraseOriginal);
console.log(`Teste 2 - Frase original: "${fraseOriginal}"`);
console.log(`  Frase invertida: "${fraseInvertida}"`);
console.log('  Esperado: "mundo Olá"\n');

// Teste 3: Frase com pontuação (mantém junto à palavra)
fraseOriginal = "Bom dia, como vai?";
fraseInvertida = inverterOrdemDasPalavras(fraseOriginal);
console.log(`Teste 3 - Frase original: "${fraseOriginal}"`);
console.log(`  Frase invertida: "${fraseInvertida}"`);
console.log('  Esperado: "vai? como dia, Bom" (pontuação mantida)\n');

// Teste 4: Frase com uma única palavra
fraseOriginal = "JavaScript";
fraseInvertida = inverterOrdemDasPalavras(fraseOriginal);
console.log(`Teste 4 - Frase original: "${fraseOriginal}"`);
console.log(`  Frase invertida: "${fraseInvertida}"`);
console.log('  Esperado: "JavaScript" (sem mudança)\n');

function inverterOrdemDasPalavras(fraseOriginal: string) {
    // Passo 1: Validação de entrada
    // Em JS, verificamos null/undefined com ! e string vazia com trim()
    if (!fraseOriginal || fraseOriginal.trim() === '') {
        return '';
    }

    // Passo 2: Divisão da fraseOriginal em palavras
    // split(/\s+/) usa RegExp: \s+ = um ou mais espaços em branco consecutivos
    // Trata corretamente múltiplos espaços seguidos
    // Exemplo: "Javascript  é   legal" → ["Javascript", "é", "legal"]
    const palavras = fraseOriginal.trim().split(/\s+/);

    // Passo 3: Inversão e reconstrução
    // reverse() inverte a ordem dos elementos do array no lugar (in-place)
    // join(' ') reconstrói a string com um espaço entre cada palavra
    // É a forma mais idiomática em JS para inverter palavras de uma fraseOriginal
    return palavras.reverse().join(' ');

    // Alternativa com loop explícito (equivalente ao Javascript original):
    // const fraseInvertida = [];
    // for (let indice = palavras.length - 1; indice >= 0; indice--) {
    //     fraseInvertida.push(palavras[indice]);
    // }
    // return fraseInvertida.join(' ');
}