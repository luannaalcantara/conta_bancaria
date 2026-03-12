import { Conta } from "./Conta";

export class ContaCorrente extends Conta {
  [x: string]: any;

    private _limite: number;

    constructor(numero: number, agencia: number, tipo: number, titular: string, saldo: number, limite: number) {
        super(numero, agencia, tipo, titular, saldo);  
        this._limite = limite;

    }

    public get limite(){
        return this._limite; // este objeto ou esta instancia da classe
    }

    public set limite(limite: number){
        this._limite = limite;
        }

        public sacar(valor: number): boolean {
            
            if((this.saldo + this._limite) < valor){   // verificando que o saldo é menor
                console.log("\n Saldo Insuficiente!");
                return false;
            }

            this.saldo = this.saldo - valor;
            return true;

        }

        public visualizar(): void {
            super.visualizar();
            console.log("Limite: "+ this._limite.toFixed(2));
        }


}