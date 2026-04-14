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