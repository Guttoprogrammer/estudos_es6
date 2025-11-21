/*
  ARRAYS — MÉTODOS IMPORTANTES
  ----------------------------
  for / forEach
  map
  findIndex
  every / some
  filter
  reduce
*/

const redesSociais = ['Facebook','Instagram','Twitter'];

// FOR clássico
for(let i = 0; i < redesSociais.length; i++){
    console.log(`Eu tenho perfil na rede social: ${redesSociais[i]}`);
}

// forEach (forma moderna)
redesSociais.forEach(function(nomeDaRede, indice){
    console.log(`#${indice} Eu tenho perfil na rede social: ${nomeDaRede}`);
});


// ==== map (retorna novo array transformado) ====
const alunos = ['Gustavo','Júlia','Paula','Guto'];

const alunos2 = alunos.map(function(nome){
    return {
        nome,
        curso: 'FrontEnd'
    };
});

console.log(alunos2);


// ==== map com números ====
const numeros = [1,2,3,4,5];

const dobroDosNumeros = numeros.map(n => n * 2);
console.log(dobroDosNumeros);


// ==== findIndex ====
const indiceDaPessoa = alunos2.findIndex(function(item){
    return item.nome === 'Paulo';
});

console.log(indiceDaPessoa);


// ==== every — todos precisam ser verdadeiros ====
alunos2.push({
    nome: 'Lucio',
    curso: 'BackEnd'
});

const todosAlunosSaoFrontEnd = alunos2.every(function(aluno){
    return aluno.curso === 'FrontEnd';
});

console.log(todosAlunosSaoFrontEnd);


// ==== some — se um for verdadeiro, retorna true ====
const existemAlunosFullstack = alunos2.some(function(aluno){
    return aluno.curso === 'BackEnd' && aluno.curso === 'FrontEnd';
});

console.log(existemAlunosFullstack);


// ==== filter ====
const filtraBackEnd = aluno => aluno.curso === 'BackEnd';

const alunosBackEnd = alunos2.filter(filtraBackEnd);
console.log(alunosBackEnd);


// ==== reduce — reduz array a um único valor ====
const nums = [10, 20, 30, 10];

const soma = nums.reduce(function(acumulador, atual){
    return acumulador + atual;
}, 0);

console.log(soma);


// mesma soma usando for
let somaComFor = 0;
for (let i = 0; i < nums.length; i++){
    somaComFor += nums[i];
}

console.log(somaComFor);


// reduce para concatenar nomes
const nomeDosAlunos = alunos2.reduce(function(acc, aluno){
    return acc + aluno.nome + " ";
}, "");

console.log(nomeDosAlunos);
