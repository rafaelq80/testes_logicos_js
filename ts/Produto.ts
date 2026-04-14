export class Produto {

	private _nome: string
	private _preco: number

    constructor(nome: string, preco: number) {
		this._nome = nome;
		this._preco = preco;
	}

    public get nome(): string {
		return this._nome;
	}

    public get preco(): number {
		return this._preco;
	}

    public set nome(value: string) {
		this._nome = value;
	}

	public set preco(value: number) {
		this._preco = value;
	}

    // toString() em JS é chamado automaticamente quando o objeto é convertido para string
    toString() {
        return `${this.nome} (R$ ${this.preco.toFixed(2)})`;
    }
}
