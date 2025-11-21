/*
  ASYNC / AWAIT e PROMISES
  ========================

  • Promise → representa algo que vai finalizar no futuro (resolve / reject)
  • async → transforma uma função para trabalhar com await
  • await → pausa a função até a Promise terminar, SEM travar o programa

  Exemplo clássico:
    - função muito pesada
    - setTimeout simulando requisição externa
*/

/////////////////////////////
// Função síncrona pesada //
/////////////////////////////

function funcaoMuitoPesada() {
    let execucoes = 0;

    // simula tarefa extremamente pesada
    for (let i = 0; i < 1000000000; i++) {
        execucoes++;
    }

    return execucoes;
}


////////////////////////////////////////////////
// Mesma lógica, mas usando Promise (correto) //
////////////////////////////////////////////////

const funcaoMuitoPesadaPromise = new Promise((resolve, reject) => {
    try {
        let execucoes = 0;

        for (let i = 0; i < 1000000000; i++) {
            execucoes++;
        }

        resolve(execucoes);
    } catch (e) {
        reject("Houve um erro nas iterações");
    }
});


////////////////////////////////////////////////////
// Promise com parâmetros (simulando login fake) //
////////////////////////////////////////////////////

const promiseComParametros = (login, senha) => {
    return new Promise((resolve, reject) => {

        // setTimeout simula tempo de resposta de servidor
        setTimeout(() => {
            resolve(`Logado com o usuário ${login}`);
        }, 3000);

    });
};


///////////////////////////////////
// ASYNC / AWAIT na prática      //
///////////////////////////////////

async function execucaoPrincipal() {
    console.log("inicio");

    // exemplo usando .then()
    promiseComParametros('guto@gmail.com', 123456)
        .then(resultado => {
            console.log(resultado);
        });

    try {
        // aqui sim usamos await de verdade
        // pausando essa função até a Promise finalizar
        const resultado = await funcaoMuitoPesadaPromise;
        console.log(resultado);
    } catch (e) {
        console.log(e);
    }

    console.log("fim");
}

execucaoPrincipal();
