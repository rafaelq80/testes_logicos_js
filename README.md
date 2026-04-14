# Dominando Testes Lógicos - Solução Comentada
<br />

<div align="center">
	<img src="https://i.imgur.com/r9lrbPG.png" title="source: imgur.com" width="30%"/>
    &emsp;
    <img src="https://i.imgur.com/izFuHID.png" title="source: imgur.com" width="30%"/>
</div>

<br />
Este repositório reúne a resolução detalhada de exercícios comuns em testes técnicos aplicados em processos seletivos para contratação de pessoas desenvolvedoras Júnior, utilizando JavaScript e TypeScript.
O objetivo é apresentar **soluções comentadas**, simples e diretas, que ajudam no entendimento da lógica por trás de cada problema.
<br />

## **📌 Objetivo do Repositório**
- Desenvolver o raciocínio lógico aplicado ao contexto de tecnologia.
- Reforçar conceitos fundamentais usados em testes de contratação.
- Apresentar soluções claras, passo a passo, para facilitar o aprendizado.
- Servir como material de estudo para quem está se preparando para entrevistas técnicas.

<br />

## ✅ Exercício 01 - Cifra de César Simples

Dada uma String e um número inteiro n, retorne uma nova String onde cada letra da original foi deslocada n posições para frente no alfabeto.

<br />

### Lógica

O algoritmo implementa a Cifra de César através dos seguintes passos:

1. **Normalização do Deslocamento:** Garante que deslocamentos maiores que 26 sejam convertidos para o intervalo válido (0-25), pois o alfabeto tem 26 letras.
2. **Iteração Caractere por Caractere:**
   - Percorre toda a string usando um laço `for` e analisa cada caractere individualmente.
   - Em JavaScript, cada caractere possui um **valor numérico Unicode**, acessado via `charCodeAt()`.

**Exemplos:**

| Caractere | Valor Numérico |
| --------- | -------------- |
| `'A'`     | 65             |
| `'B'`     | 66             |
| `'C'`     | 67             |
| ...       | ...            |
| `'Z'`     | 90             |
| `'a'`     | 97             |
| `'b'`     | 98             |
| `'c'`     | 99             |
| ...       | ...            |
| `'z'`     | 122            |

3. **Classificação do Caractere:**
   - **Letra minúscula** (`a-z`): Aplica o deslocamento mantendo no intervalo minúsculo
   - **Letra maiúscula** (`A-Z`): Aplica o deslocamento mantendo no intervalo maiúsculo
   - **Não-letra** (espaços, números, pontuação): Mantém o caractere original

4. **Wrap-around (Circularidade):**
   - Quando uma letra ultrapassa o final do alfabeto, ela "volta" ao início:
     - `'z' + 2` → `'b'` (subtrai 26)
     - `'Z' + 5` → `'E'` (subtrai 26)

5. **Construção do Resultado:** Usa um array com `join('')` para eficiência, adicionando cada caractere processado e construindo a string resultante ao final.

<br />

### Código JavaScript

```javascript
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

function aplicarCifraDeCesar(texto, deslocamento) {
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
```

<br />

## ✅ Exercício 02 - Par com menor diferença

Dado um array de inteiros e um número alvo x, encontre dois números no array cuja soma seja x. Se houver múltiplos pares, retorne aquele com a menor diferença absoluta entre eles.

<br />

### Lógica

O algoritmo utiliza a técnica dos **dois ponteiros** (two pointers) de forma eficiente:

1. **Ordenação do Array:** Ordena o array para permitir a busca eficiente com dois ponteiros.
2. **Inicialização:**
   - `esquerda`: ponteiro no início do array (menor valor)
   - `direita`: ponteiro no fim do array (maior valor)
   - `menorDiferenca`: armazena a menor diferença encontrada
   - `parResposta`: armazena o par com menor diferença

<br />

> [!TIP]
>
> Na variável `menorDiferenca`, foi utilizado `Number.MAX_SAFE_INTEGER`, que é uma **constante** do objeto `Number` em JavaScript que representa o **maior inteiro seguro** que pode ser representado com precisão, ou seja, 9.007.199.254.740.991 (2⁵³ - 1).
>
> Quando você está procurando o **menor valor** em um conjunto de dados numéricos, uma técnica muito utilizada é:
>
> 1. Começar com o **maior valor possível**
> 2. Comparar cada novo valor encontrado
> 3. Se o novo valor for menor, substitui o valor atual

<br />

3. **Técnica dos Dois Ponteiros:**
   Enquanto `esquerda < direita`:
   - **Soma = alvo**: Verifica se a diferença é menor que a registrada. Se sim, atualiza o par. Move `direita--` para continuar buscando.
   - **Soma < alvo**: Precisa aumentar a soma → move `esquerda++`
   - **Soma > alvo**: Precisa diminuir a soma → move `direita--`

4. **Cálculo da Diferença:** Usa `Math.abs()` para garantir uma diferença positiva.

<br />

### Código JavaScript

```javascript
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

function encontrarParComMenorDiferenca(numeros, alvo) {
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
```

<br />

## ✅ Exercício 03 - Palavra Mais Frequente

Dada uma frase (String), retorne a palavra que mais aparece. Considere que as palavras são separadas por espaços e ignore maiúsculas/minúsculas ("a" e "A" contam como a mesma palavra).

<br />

### Lógica

O algoritmo utiliza **Map para contagem de frequências** através dos seguintes passos:

1. **Validação Inicial:** Verifica se a frase é nula/indefinida ou vazia antes de processar.
2. **Preparação da Frase:**
   - Converte para minúsculas com `toLowerCase()` para ignorar case
   - Divide por espaços usando `split(/\s+/)` (expressão regular que aceita múltiplos espaços)
3. **Contagem com Map:**
   Utiliza `Map` onde:
   - **Chave**: palavra
   - **Valor**: quantidade de ocorrências
   - O operador `?? 0` (nullish coalescing) retorna a contagem atual ou 0 se for a primeira vez
4. **Limpeza de Pontuação:** Remove caracteres não-alfabéticos com `replace(/[^a-zA-ZÀ-ÿ]/g, '')`
5. **Busca do Máximo:** Percorre o mapa para encontrar a palavra com maior frequência.

<br />

### Código JavaScript

```javascript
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

function encontrarPalavraMaisFrequente(frase) {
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
```

<br />

## ✅ Exercício 04 - Número Palíndromo

Dado um número inteiro, verifique se ele é um palíndromo. Um número é palíndromo se ele pode ser lido da mesma forma de trás para frente. Retorne `true` ou `false`.

<br />

### Lógica

O algoritmo utiliza a técnica dos **dois ponteiros** após converter o número em string:

1. **Validação de Números Negativos:** Retorna `false` imediatamente para números negativos (exemplo: -121 não é palíndromo).
2. **Conversão para String:** Converte o número inteiro para string usando `String()`, facilitando a comparação caractere por caractere.
3. **Técnica dos Dois Ponteiros:**
   - `esquerda`: ponteiro no início da string (primeiro dígito)
   - `direita`: ponteiro no final da string (último dígito)
   - Comparam-se os caracteres nas duas pontas simultaneamente
4. **Comparação Simétrica:** Move os ponteiros para o centro, comparando cada par de dígitos. Se algum par for diferente, não é palíndromo.

<br />

### Código JavaScript

```javascript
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

function verificarSeEhPalindromo(numero) {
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
```

<br />

## ✅ Exercício 05 - Inverter Palavras da Frase

Dada uma frase, retorne uma nova frase com a ordem das palavras invertida, mantendo cada palavra exatamente como está. (Exemplo: "Ola mundo" → "mundo Ola").

<br />

### Lógica

O algoritmo inverte a **ordem das palavras** (não os caracteres) usando três etapas principais:

1. **Validação de Entrada:** Verifica se a frase é nula/indefinida ou vazia antes de processar.
2. **Divisão em Palavras:** Usa `split(/\s+/)` para dividir a frase em um array de palavras, tratando múltiplos espaços consecutivos.
3. **Inversão da Ordem:** Utiliza o método `reverse()` nativo de arrays do JavaScript para inverter a ordem dos elementos.
4. **Reconstrução:** Usa `join(' ')` para reunir as palavras invertidas em uma nova string separada por espaços.

<br />

### Código JavaScript

```javascript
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

function inverterOrdemDasPalavras(fraseOriginal) {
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
```

<br />

## ✅ Exercício 06 - Soma de Preços com Programação Funcional

Dada uma lista de produtos (classe `Produto` com os atributos `nome` e `preco`), utilize os métodos funcionais de array para calcular a soma dos preços de todos os produtos cujo nome começa com a letra `"A"`. Utilize um **array** para armazenar a lista de produtos que será processada.

<br />

### Lógica

O algoritmo utiliza os **métodos funcionais nativos de array** do JavaScript com programação funcional:

1. **Pipeline Funcional:** Encadeia métodos diretamente no array de produtos, sem necessidade de chamar `.stream()` como no Java.
2. **Filtragem (`filter`):** Mantém apenas produtos cujo nome começa com `"A"` usando arrow function `p => p.getNome().startsWith('A')`.
3. **Mapeamento (`map`):** Transforma o array de objetos `Produto` em um array de valores numéricos (os preços). Em JS não é necessário um método especial como `mapToDouble`, pois todos os números são do tipo `number`.
4. **Redução (`reduce`):** Método terminal que acumula todos os valores em um único resultado, somando os preços. O segundo argumento `0` é o valor inicial, garantindo que retorna `0` para arrays vazios.

<br />

### Código JavaScript

**Classe Produto**

```js
export class Produto {
    
  nome;
  preco;

  constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }

    getNome() {
        return this.nome;
    }

    setNome(nome) {
        this.nome = nome;
    }

    getPreco() {
        return this.preco;
    }

    setPreco(preco) {
        this.preco = preco;
    }

    // toString() em JS é chamado automaticamente quando o objeto é convertido para string
    toString() {
        return `${this.nome} (R$ ${this.preco.toFixed(2)})`;
    }
}
```

**Solução**

```javascript
import { Produto } from './Produto.js';

console.log("=== TESTES DE VALIDAÇÃO DA SOMA COM PROGRAMAÇÃO FUNCIONAL ===\n");

// Teste 1: Múltiplos produtos começando com "A"
console.log("Teste 1 - Múltiplos produtos com letra 'A':");
let produtos = [
    new Produto("Caqui", 22.00),
    new Produto("Abacaxi", 10.00),
    new Produto("Amora", 15.00),
    new Produto("Morango", 12.00)
];
let soma = calcularSomaProdutosComLetraA(produtos);
console.log(`  Produtos: [${produtos}]`);
console.log(`  Soma dos produtos com 'A': R$ ${soma.toFixed(2)}`);
console.log("  Esperado: R$ 25.00 (Abacaxi: 10.00 + Amora: 15.00)\n");

// Teste 2: Nenhum produto começa com "A"
console.log("Teste 2 - Nenhum produto com letra 'A':");
produtos = [
    new Produto("Banana", 5.00),
    new Produto("Caqui", 8.00),
    new Produto("Melancia", 15.00)
];
soma = calcularSomaProdutosComLetraA(produtos);
console.log(`  Produtos: [${produtos}]`);
console.log(`  Soma dos produtos com 'A': R$ ${soma.toFixed(2)}`);
console.log("  Esperado: R$ 0.00 (nenhum produto filtrado)\n");

// Teste 3: Todos os produtos começam com "A"
console.log("Teste 3 - Todos os produtos com letra 'A':");
produtos = [
    new Produto("Abacate", 7.50),
    new Produto("Abóbora", 4.00),
    new Produto("Azeitona", 12.50)
];
soma = calcularSomaProdutosComLetraA(produtos);
console.log(`  Produtos: [${produtos}]`);
console.log(`  Soma dos produtos com 'A': R$ ${soma.toFixed(2)}`);
console.log("  Esperado: R$ 24.00 (todos: 7.50 + 4.00 + 12.50)\n");

// Teste 4: Case sensitive - "a" minúsculo não será filtrado
console.log("Teste 4 - Case sensitive (minúscula):");
produtos = [
    new Produto("Abacaxi", 10.00),
    new Produto("abacate", 8.00),
    new Produto("Amora", 6.00)
];
soma = calcularSomaProdutosComLetraA(produtos);
console.log(`  Produtos: [${produtos}]`);
console.log(`  Soma dos produtos com 'A': R$ ${soma.toFixed(2)}`);
console.log("  Esperado: R$ 16.00 (apenas 'A' maiúsculo: 10.00 + 6.00)\n");

// Teste 5: Lista vazia
console.log("Teste 5 - Lista vazia:");
produtos = [];
soma = calcularSomaProdutosComLetraA(produtos);
console.log(`  Produtos: [${produtos}]`);
console.log(`  Soma dos produtos com 'A': R$ ${soma.toFixed(2)}`);
console.log("  Esperado: R$ 0.00 (lista vazia)\n");

function calcularSomaProdutosComLetraA(produtos) {
    // Pipeline funcional em JS — equivalente ao Stream API do Java:

    return produtos
        // Etapa 1: CRIAÇÃO DO PIPELINE
        // Em JS, arrays já possuem métodos funcionais nativos (filter, map, reduce)

        // Etapa 2: FILTRAGEM 
        // Apenas produtos cujo nome começa com 'A' passam para a próxima etapa
        .filter(produto => produto.getNome().startsWith('A'))

        // Etapa 3: MAPEAMENTO 
        // .map() transforma cada Produto no seu preço 
        .map(produto => produto.getPreco())

        // Etapa 4: REDUÇÃO
        // .reduce() acumula os valores; o 0 é o valor inicial (retornado em array vazio)
        // (acumulador, valorAtual) => acumulador + valorAtual
        .reduce((acumulador, preco) => acumulador + preco, 0);
}
```

<br />

## ✅ Exercício 07 - Segundo Maior Número

Dado um array de números inteiros, encontre o segundo maior número. **Não modifique o array original**.

<br />

### Lógica

O algoritmo encontra o segundo maior número em **uma única passagem** (O(n)) usando duas variáveis de rastreamento:

1. **Inicialização:**
   Duas variáveis inicializadas com `-Infinity`:
   - `maior`: armazena o maior número encontrado
   - `segundoMaior`: armazena o segundo maior número

2. **Validação:** Verifica se o array tem pelo menos 2 elementos, lançando um `Error` caso contrário.

3. **Percurso Único:**
   Para cada número, avalia duas condições:
   - **Se `numero > maior`**: o antigo maior se torna o segundo maior, e o número atual se torna o maior
   - **Se `numero > segundoMaior` E `numero !== maior`**: atualiza apenas o segundo maior

4. **Tratamento de Casos Especiais:** Se `segundoMaior` ainda for `-Infinity`, todos os números eram iguais, então retorna o `maior`.

<br />

> [!TIP]
>
> Em JavaScript, `-Infinity` é o equivalente ao `Integer.MIN_VALUE` do Java. É a representação do menor valor possível, garantindo que qualquer número real encontrado no array será necessariamente maior.

<br />

### Código JavaScript

```javascript
console.log("=== TESTES DE VALIDAÇÃO PARA ENCONTRAR O SEGUNDO MAIOR NÚMERO ===\n");

// Teste 1: Array crescente simples
console.log("Teste 1 - Array crescente:");
let numerosInteiros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let segundoMaior = encontrarSegundoMaiorNumero(numerosInteiros);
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

function encontrarSegundoMaiorNumero(numerosInteiros) {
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
    let maiorNumero = -Infinity;
    let segundoMaiorNumero = -Infinity;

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
```

<br />

## ✅ Exercício 08 - Verificar Anagramas

Dadas duas strings, verifique se uma é um anagrama da outra. Um anagrama ocorre quando uma palavra pode ser reorganizada para formar a outra, utilizando exatamente as mesmas letras. Retorne `true` ou `false`.

| **Entrada**                                          | **Saída** |
| ---------------------------------------------------- | --------- |
| palavra01 = `"amor"` <br /> palavra02 = `"roma"`     | true      |
| palavra01 = `"rio"` <br /> palavra02 = `"casa"`      | false     |

<br />

### Lógica

1. **Verificação de comprimento**: Valida se ambas as strings têm o mesmo tamanho, pois anagramas necessariamente devem ter a mesma quantidade de caracteres.
2. **Verificação de palavras iguais**: Valida se ambas as strings são iguais, pois anagrama implica uma *reorganização* diferente das letras — uma palavra não pode ser anagrama de si mesma.
3. **Normalização**: Converte ambas as strings para minúsculas com `toLowerCase()`, garantindo que a comparação seja case-insensitive.
4. **Conversão para arrays**: Transforma cada string em um array de caracteres com `split('')`.
5. **Ordenação**: Ordena alfabeticamente os caracteres de ambos os arrays com `sort()`.
6. **Comparação**: Une os arrays de volta em strings com `join('')` e compara com `===`. Em JS, arrays não podem ser comparados diretamente por valor com `===` (seria comparação de referência), por isso a conversão para string é necessária.

<br />

### Código JavaScript

```javascript
console.log("=== TESTES DE VALIDAÇÃO DE ANAGRAMAS ===\n");

// Teste 1: Não são anagramas - letras completamente diferentes
let palavra01 = "rio";
let palavra02 = "casa";
let validarAnagrama = verificarSeEhAnagrama(palavra01, palavra02);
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

function verificarSeEhAnagrama(palavra01, palavra02) {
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
    const caracteres01 = palavra01.toLowerCase().split('');
    const caracteres02 = palavra02.toLowerCase().split('');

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
```

<br />

## ✅ Exercício 09 - Imprimir Padrão de Pirâmide

Dado um número inteiro n, imprima uma pirâmide de n andares usando o caractere `*`.

| **Entrada** | **Saída**                                                    |
| ----------- | ------------------------------------------------------------ |
| numero = 3  | <div align="center"><img src="https://i.imgur.com/R7HKi9K.png" title="source: imgur.com" /></div> |

<br />

### Lógica

O algoritmo utiliza **três laços aninhados** para construir a pirâmide linha por linha:

1. **Laço Externo** (`andar` de 1 até `numero`): Controla o número de andares da pirâmide. Cada iteração representa uma linha completa.
2. **Primeiro Laço Interno** (`espacos` de 0 até `numero - andar`): Adiciona os **espaços em branco** à esquerda para centralizar os asteriscos.
   - No andar 1: adiciona `numero - 1` espaços
   - No andar 2: adiciona `numero - 2` espaços
   - No último andar: adiciona `0` espaços
3. **Segundo Laço Interno** (`asteriscos` de 0 até `2 * andar - 1`): Adiciona os **asteriscos** de cada andar.
   - No andar 1: adiciona `1` asterisco (2×1 - 1 = 1)
   - No andar 2: adiciona `3` asteriscos (2×2 - 1 = 3)
   - No andar 3: adiciona `5` asteriscos (2×3 - 1 = 5)
4. **Impressão da Linha**: Em JavaScript, como não há `System.out.print()` sem quebra de linha, cada andar é montado em uma string e exibido com `console.log()`.

<br />

### Exemplo Visual (n = 3)

```
  *      <- 2 espaços + 1 asterisco
 ***     <- 1 espaço  + 3 asteriscos
*****    <- 0 espaços + 5 asteriscos
```

<br />

### Fórmulas Matemáticas

| Andar (i) | Espaços (`n - i`) | Asteriscos (`2×i - 1`) |
| --------- | ----------------- | ---------------------- |
| 1         | n - 1             | 1                      |
| 2         | n - 2             | 3                      |
| 3         | n - 3             | 5                      |
| n         | 0                 | 2n - 1                 |

<br />

### Código JavaScript

```javascript
console.log("=== TESTES DE VALIDAÇÃO DA PIRÂMIDE ===\n");

// Teste 1: Pirâmide pequena com 3 andares
console.log("Teste 1 - Pirâmide com 3 andares:");
let numeroAndares = 3;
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

function imprimirPiramide(numeroAndares) {
    // Laço externo: controla cada andar da pirâmide (de cima para baixo)
    // Itera de 1 até numeroAndares, onde cada iteração representa um andar
    for (let andar = 1; andar <= numeroAndares; andar++) {

        // Em JS não há System.out.print() sem quebra de linha;
        // montamos a linha completa em uma string antes de exibir com console.log()
        let linha = '';

        // Laço interno 1: Adiciona espaços à esquerda para centralização
        // Quantidade de espaços = (numeroAndares - andar)
        // Andar 1: n-1 espaços | Andar 2: n-2 espaços | Último andar: 0 espaços
        for (let espacos = 0; espacos < numeroAndares - andar; espacos++) {
            linha += ' ';
        }

        // Laço interno 2: Adiciona os asteriscos do andar
        // Quantidade de asteriscos = (2 × andar - 1)
        // Progressão ímpar: 1, 3, 5, 7... mantém a simetria da pirâmide
        for (let asteriscos = 0; asteriscos < 2 * andar - 1; asteriscos++) {
            linha += '*';
        }

        // console.log() imprime a linha com quebra de linha no final
        console.log(linha);
    }
}
```

<br />

## ✅ Exercício 10 - Soma dos Dígitos de uma String

Dada uma String, que pode conter letras e números, encontre e retorne a soma de todos os dígitos individuais presentes nela.

<br />

### Lógica

O algoritmo percorre a string caractere por caractere, identificando e somando apenas os dígitos numéricos:

1. **Inicialização:** Variável `soma` começa em `0` para acumular os valores dos dígitos encontrados.
2. **Iteração Caractere por Caractere:** Usa um loop `for` tradicional percorrendo cada índice da string.
3. **Identificação de Dígitos:** Utiliza a expressão regular `/\d/` com `test()` para verificar se o caractere é um dígito (0-9).
4. **Conversão e Soma:** Converte o caractere dígito para seu valor numérico com `Number()` e adiciona à soma.

<br />

### Código JavaScript

```javascript
console.log("=== TESTES DE VALIDAÇÃO DA SOMA DOS DÍGITOS DE UMA STRING ===\n");

// Teste 1: String com letras e números intercalados
console.log("Teste 1 - Letras e números intercalados:");
let caracteresValidar = "a1b2c3";
let validacaoSoma = somarDigitosDaString(caracteresValidar);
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

function somarDigitosDaString(caracteresValidar) {
    // Passo 1: Inicialização do acumulador
    // Variável que armazenará a soma total dos dígitos encontrados
    let somaTotal = 0;

    // Passo 2: Percorre cada caractere da string
    // Loop tradicional com índice: acessa cada posição da string
    for (let indice = 0; indice < caracteresValidar.length; indice++) {
        const caractereAtual = caracteresValidar[indice];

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
```
