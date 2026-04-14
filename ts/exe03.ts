console.log("=== TESTES DE VALIDAÇÃO DA PALAVRA MAIS FREQUENTE ===\n");

// Teste 1: Exemplo básico com repetição clara
let frase = "Pega o pato, pega o pato";
let resposta = encontrarPalavraMaisFrequente(frase);
console.log(`Teste 1 - Frase: "${frase}"`);
console.log(`  Palavra mais frequente: "${resposta}"`);
console.log('  Esperado: "pato" (aparece 2 vezes)\n');

// Teste 2: Múltiplas palavras com frequências diferentes
frase = "Javascript é legal Javascript é poderoso Javascript é divertido";
resposta = encontrarPalavraMaisFrequente(frase);
console.log(`Teste 2 - Frase: "${frase}"`);
console.log(`  Palavra mais frequente: "${resposta}"`);
console.log('  Esperado: "Javascript" (aparece 3 vezes)\n');

// Teste 3: Case insensitive - maiúsculas e minúsculas
frase = "Casa casa CASA CaSa";
resposta = encontrarPalavraMaisFrequente(frase);
console.log(`Teste 3 - Frase: "${frase}"`);
console.log(`  Palavra mais frequente: "${resposta}"`);
console.log('  Esperado: "casa" (aparece 4 vezes, ignorando case)\n');

// Teste 4: Com pontuação e múltiplos espaços
frase = "Olá,  olá!  Olá...  mundo  mundo";
resposta = encontrarPalavraMaisFrequente(frase);
console.log(`Teste 4 - Frase: "${frase}"`);
console.log(`  Palavra mais frequente: "${resposta}"`);
console.log('  Esperado: "olá" (aparece 3 vezes, pontuação removida)\n');

// Teste 5: Todas as palavras aparecem uma vez
frase = "cada palavra aparece apenas uma vez";
resposta = encontrarPalavraMaisFrequente(frase);
console.log(`Teste 5 - Frase: "${frase}"`);
console.log(`  Palavra mais frequente: "${resposta}"`);
console.log("  Esperado: qualquer palavra (todas têm frequência 1)\n");

function encontrarPalavraMaisFrequente(frase: string) {
    // Passo 1: Validação de entrada
    // Em JS, verificamos null/undefined com o operador ! e string vazia com trim()
    if (!frase || frase.trim() === '') {
        return '';
    }

    // Passo 2: Estrutura de dados para contagem
    // Map é a estrutura ideal para contagem de frequências em JS:
    // - Chave: palavra (string) | Valor: número de ocorrências (number)
    // - Busca e inserção são O(1) em média
    const contagemFrequencias = new Map();

    // Passo 3: Normalização e divisão da frase
    // toLowerCase() converte tudo para minúsculas (case-insensitive)
    // split(/\s+/) usa RegExp: \s+ = um ou mais espaços em branco consecutivos
    // Exemplo: "Javascriptscript  é   legal" → ["Javascriptscript", "é", "legal"]
    const palavras = frase.toLowerCase().split(/\s+/);

    // Passo 4: Contagem de cada palavra
    for (let palavra of palavras) {
        // Remove todos os caracteres não-alfabéticos (pontuação, números, etc.)
        // /[^a-zA-ZÀ-ÿ]/g — o flag 'g' substitui todas as ocorrências (global)
        // À-ÿ cobre letras acentuadas do português (ã, é, ç, etc.)
        // Exemplo: "olá!" → "olá", "Javascriptscript123" → "Javascriptscript"
        palavra = palavra.replace(/[^a-zA-ZÀ-ÿ]/g, '');

        if (palavra !== '') {
            // Map.get() retorna undefined se a chave não existe
            // O operador ?? (nullish coalescing) retorna 0 se o valor for undefined/null
            // Equivale ao getOrDefault(palavra, 0) do Javascript
            // Exemplo: primeira vez "Javascriptscript" → undefined ?? 0 = 0 → 0 + 1 = 1
            //          segunda vez  "Javascriptscript" → 1 ?? 0 = 1 → 1 + 1 = 2
            contagemFrequencias.set(palavra, (contagemFrequencias.get(palavra) ?? 0) + 1);
        }
    }

    // Passo 5: Busca pela palavra mais frequente
    let palavraMaisFrequente = '';
    let maiorContagem = 0;

    // Map.entries() retorna pares [chave, valor]
    // A desestruturação [palavra, contagem] extrai os valores diretamente
    for (const [palavra, contagem] of contagemFrequencias.entries()) {
        // Usando > (e não >=), em caso de empate mantém a primeira palavra encontrada
        if (contagem > maiorContagem) {
            maiorContagem = contagem;
            palavraMaisFrequente = palavra;
        }
    }

    // Passo 6: Retorna a palavra mais frequente (em minúsculas)
    return palavraMaisFrequente;
}