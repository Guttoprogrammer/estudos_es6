/*
  MAP e SET
  =========

  MAP
  ---
  • Estrutura para guardar pares chave → valor
  • Aceita QUALQUER tipo de chave (string, number, objeto…)
  • Mantém a ordem de inserção
  • Métodos principais:
      set(chave, valor)
      get(chave)
      has(chave)
      delete(chave)
      clear()
      size
      keys(), values(), entries()

  SET
  ---
  • Estrutura que guarda valores ÚNICOS (não permite duplicados)
  • Muito útil para remover itens repetidos de arrays
  • Métodos principais:
      add(valor)
      delete(valor)
      has(valor)
      clear()
      size
      keys(), values()
*/

//////////////////////
//       MAP        //
//////////////////////

let meuMap = new Map();

// adicionando valores
meuMap.set("nome", "José");
meuMap.set("stack", "HTML, CSS, JS");

console.log(meuMap); // Map { 'nome' → 'José', 'stack' → 'HTML, CSS, JS' }

const nome = meuMap.get("nome"); // recupera um valor pela chave
console.log(nome);

console.log(meuMap.size); // quantidade de itens
console.log(meuMap.has("nome")); // verifica se existe

// meuMap.clear(); // limpa tudo

console.log(meuMap.size);

//// Percorrendo chaves
for (let chave of meuMap.keys()) {
    console.log(chave);
}

//// Percorrendo valores
for (let valor of meuMap.values()) {
    console.log(valor);
}

//// Entradas completas: [chave, valor]
for (let entrada of meuMap.entries()) {
    console.log(entrada); // ['nome', 'José']
}

//// Entrada formatada
for (let [chave, valor] of meuMap.entries()) {
    console.log(`${chave}: ${valor}`);
}

// deletando item específico
meuMap.delete("stack");
console.log(meuMap);


//////////////////////
//       SET        //
//////////////////////

const cpfs = new Set();

cpfs.add("159.846.820-01");
cpfs.add("050.028.770-87");
cpfs.add("153.879.030-08");

console.log(cpfs); // Set { '159...', '050...', '153...' }

// keys e values são iguais em Set (porque não há chave)
console.log(cpfs.keys());
console.log(cpfs.values());

// percorrendo Set
cpfs.forEach((valor) => {
    console.log(valor);
});

//// Removendo itens duplicados de um array usando Set
const array = ['Joao', 'Carlos', 'Carlos', 'Roberto', 'Roberto', 'Ana'];

// Set automaticamente remove duplicados
const arrayComSet = new Set([...array]);
console.log(arrayComSet);

// Convertendo de volta para ARRAY (sem duplicatas)
const arraySemItensDuplicados = [...arrayComSet];
console.log(arraySemItensDuplicados);

// No console:
// SET aparece como {}  (mas não é objeto!)
// ARRAY aparece como []
