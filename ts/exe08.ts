console.log("=== TESTES DE VALIDAÇÃO DE ANAGRAMAS ===\n");

// Teste 1: Não são anagramas - letras completamente diferentes
let palavra01: string = "rio";
let palavra02: string = "casa";
let validarAnagrama: boolean = verificarSeEhAnagrama(palavra01, palavra02);
console.log(`Teste 1 - "${palavra01}" e "${palavra02}": ${validarAnagrama} (esperado: false)`);

// Teste 2: São anagramas clássicos
palavra01 = "amor";
palavra02 = "roma";
validarAnagrama = verificarSeEhAnagrama(palavra01, palavra02);
console.log(`Teste 2 - "${palavra01}" e "${palavra02}": ${validarAnagrama} (esperado: true)`);

// Teste 3: Palavras iguais (não são anagramas pela definição estrita)
palavra01 = "casa";
palavra02 = "casa";
validarAnagrama = verificarSeEhAnagrama(palavra01, palavra02);
console.log(`Teste 3 - "${palavra01}" e "${palavra02}": ${validarAnagrama} (esperado: false - mesma palavra)`);

// Teste 4: Tamanhos diferentes
palavra01 = "amor";
palavra02 = "amora";
validarAnagrama = verificarSeEhAnagrama(palavra01, palavra02);
console.log(`Teste 4 - "${palavra01}" e "${palavra02}": ${validarAnagrama} (esperado: false)`);

// Teste 5: Maiúsculas e Minúsculas (case insensitive)
palavra01 = "Salvar";
palavra02 = "Larvas";
validarAnagrama = verificarSeEhAnagrama(palavra01, palavra02);
console.log(`Teste 5 - "${palavra01}" e "${palavra02}": ${validarAnagrama} (esperado: true - ignora case)\n`);

function verificarSeEhAnagrama(palavra01: string, palavra02: string): boolean {
    // Passo 1: Validação de comprimento
    // Anagramas devem ter exatamente o mesmo número de caracteres
    if (palavra01.length !== palavra02.length) {
        return false;
    }

    // Passo 2: Validação de igualdade (definição estrita de anagrama)
    // toLowerCase() + === substitui o equalsIgnoreCase() do Java
    if (palavra01.toLowerCase() === palavra02.toLowerCase()) {
        return false;
    }

    // Passo 3: Normalização e conversão para arrays de caracteres
    // split('') divide a string em um array de caracteres individuais
    // Equivale ao toCharArray() do Java
    // Exemplo: "amor" → ['a', 'm', 'o', 'r']
    const caracteres01: string[] = palavra01.toLowerCase().split('');
    const caracteres02: string[] = palavra02.toLowerCase().split('');

    // Passo 4: Ordenação alfabética dos arrays
    // sort() sem comparador ordena strings/caracteres em ordem lexicográfica crescente
    // Exemplo: ['r','o','m','a'] → ['a','m','o','r']
    caracteres01.sort();
    caracteres02.sort();

    // Passo 5: Comparação dos arrays ordenados
    // Em JS, arrays não podem ser comparados diretamente com === (compara referência)
    // Convertemos de volta para string com join('') e então comparamos com ===
    // Se as strings resultantes forem iguais, as palavras têm exatamente as mesmas letras
    // Exemplo: ['a','m','o','r'].join('') === ['a','m','o','r'].join('') → "amor" === "amor"
    return caracteres01.join('') === caracteres02.join('');
}