//Método antigo(antes do ECMASCRIPT6+) de criar objetos no JavaScript

// function Pokemon(nomeDoPokemon, tipoDoPokemon) {
//     this.nome = nomeDoPokemon;
//     this.tipo = tipoDoPokemon;
// }

// const pikachu = new Pokemon('Pikachu','Elétrico');
// console.log(pikachu);

    class Pokemon {

        #hp = 100; //com o uso da # hashtag tranformamos um  atributo em privado, ou seja, somente é acessado de veradade, ou recuperado, com o uso da # também. Como e possivel ver na funcaoo exibeHp(), útil para tratamento de dados sensiveis

        constructor(nomeDoPokemon, tipoDoPokemon){//o construtor do objeto
            this.nome = nomeDoPokemon;
            this.tipo = tipoDoPokemon;
        };

        
        atacar(nomeDoAtaque){//um método
            console.log(`${this.nome} atacou com ${nomeDoAtaque}`)
        }

        recebeuAtaque(){
            this.#hp -= 10;
        }

         exibeHp(){
            console.log(this.#hp)
        }

    }

    class Pikachu extends Pokemon {
        constructor(){//herdamos os argumentos do construtor 
            super('Pikachu','Elétrico')
        }

        atacar(){
            console.log(`${this.nome} atacou com Choque do trovão`)
        }

       
    }



// const pikachuDoAsh =  new Pikachu('Pikachu', 'Elétrico'); como adicionamos o super, nao precisamos receber os argumentos nesta linha novamente, pois já está na linha 25 a 27
const pikachuDoAsh =  new Pikachu();

console.log(pikachuDoAsh)
pikachuDoAsh.recebeuAtaque();

pikachuDoAsh.exibeHp()

pikachuDoAsh.hp =+ 500
console.log(pikachuDoAsh)



pikachuDoAsh.atacar()
const pikachu =  new Pokemon('Pikachu', 'Elétrico');


// console.log(pikachu)
// console.log(pikachuDoAsh)
// pikachu.atacar('Choque do trovão!');

// console.log(pikachu instanceof Pokemon);//true
// console.log(pikachuDoAsh instanceof Pokemon);//true
// console.log(pikachuDoAsh instanceof Pikachu);//true
// console.log(pikachu instanceof Pikachu);//false