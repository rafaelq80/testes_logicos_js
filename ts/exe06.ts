import { Produto } from "./Produto.ts";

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

function calcularSomaProdutosComLetraA(produtos: Produto[]) {
    // Pipeline funcional em JS — equivalente ao Stream API do Java:

    return produtos
        // Etapa 1: CRIAÇÃO DO PIPELINE
        // Em JS, arrays já possuem métodos funcionais nativos (filter, map, reduce)

        // Etapa 2: FILTRAGEM 
        // Apenas produtos cujo nome começa com 'A' passam para a próxima etapa
        .filter(produto => produto.nome.startsWith('A'))

        // Etapa 3: MAPEAMENTO 
        // .map() transforma cada Produto no seu preço 
        .map(produto => produto.preco)

        // Etapa 4: REDUÇÃO
        // .reduce() acumula os valores; o 0 é o valor inicial (retornado em array vazio)
        // (acumulador, valorAtual) => acumulador + valorAtual
        .reduce((acumulador, preco) => acumulador + preco, 0);
}