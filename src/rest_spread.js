/*
  REST e SPREAD
  =============
  REST  (...valores)  → junta vários valores em um array.
  SPREAD (...array)    → espalha os valores de um array/objeto.
*/

// === Exemplo sem REST (forma antiga) ===
function somar(){
    let soma = 0;

    // "arguments" é um pseudo-array com todos os argumentos passados
    for (let i = 0; i < arguments.length; i++){
        soma += arguments[i];
    }
    return soma;
}

console.log(somar(10, 20, 30, 40, 50));


// === Exemplo com REST ===
function somarComRest(...numeros){
    // numeros vira um array real
    const soma = numeros.reduce((total, numeroAtual) => {
        return total + numeroAtual;
    }, 0);
    return soma;
}

console.log(somarComRest(10, 20, 30, 40, 50));


// === SPREAD — espalha valores ===
const numeros = [1, 2, 3, 4];
console.log(...numeros); // imprime 1 2 3 4

// juntando arrays
const timesDeFutebolSp = ['Corinthians', 'São Paulo', 'Palmeiras', 'Santos'];
const timesDeFutebolRj = ['Flamengo','Vasco','Fluminense', 'Botafogo'];

const timesRjeSp = [...timesDeFutebolSp, ...timesDeFutebolRj];
console.log(timesRjeSp);


// === clonando e alterando objetos sem repetir tudo ===
const carroDaFulana = {
    modelo: 'Gol',
    marca: 'VW',
    motor: 1.6
};

const carroDaCiclana = {
    ...carroDaFulana,  // copia tudo
    motor: 1.8         // altera apenas o que quiser
};

console.log(carroDaFulana, carroDaCiclana);


// === Desestruturação de objetos ===
const { motor: motorCarroDaFulana } = carroDaFulana;
const { motor: motorCarroDaCiclana } = carroDaCiclana;

console.log(motorCarroDaFulana);
console.log(motorCarroDaCiclana);


// === Desestruturação de arrays ===
const [item1, item2, item3, ...outrosTimes] = timesRjeSp;

console.log(item1);
console.log(item2);
console.log(item3);
console.log(outrosTimes); // o resto do array
