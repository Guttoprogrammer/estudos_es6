/*
  ARROW FUNCTIONS
  ---------------
  VANTAGENS:
  • Sintaxe mais curta
  • Ótima para callbacks (map, filter, reduce...)
  • Não tem "this" próprio (importante!)

  QUANDO NÃO USAR:
  • Quando você precisa do "this" dentro da função
  • Quando precisa de "arguments"
*/

const minhaFuncao = () => "Diz olá"; 
console.log(minhaFuncao());


// retornando objeto diretamente → precisa de parênteses
const retornaUmCarro = () => ({
  modelo: 'Ka',
  fabricante: 'Ford'
});

console.log(retornaUmCarro());


// Métodos de objeto NÃO devem usar arrow (por causa do this)
const carro = {
  velocidadeAtual: 40,

  acelerar(){
    this.velocidadeAtual += 10; // funciona
  },

  frear(){
    this.velocidadeAtual -= 10;
  }
};

carro.acelerar();
carro.frear();
console.log(carro.velocidadeAtual);
