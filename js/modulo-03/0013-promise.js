// Função que retorna uma promise

function asyncFunction() {
  return new Promise((resolve, reject) => {
    // Simulando uma operação assíncrona

    setTimeout(() => {
    const isSuccess = true // altere para false para testar o reject

    if (isSuccess) {
      resolve("Operação bem-sucedida!") // resolve a promise com uma mensagem de sucesso
    } else {
      reject("Ocorreu um erro na operação.") // rejeita a promise com uma mensagem de erro
    }
  }, 3000) // simula uma operação assíncrona que leva 3 segundos 
  })
}

// visualizando que o retorno da função é uma promise
// console.log(asyncFunction()) // retorna uma promise pendente


asyncFunction()
.then((response) => { // retorna o resultado da promise caso seja resolvida
  console.log("sucesso", response)
}).catch((error) => {
  console.error(error) // retorna o erro caso a promise seja rejeitada
}).finally(() => {
  console.log("Operação finalizada") // executa independente do resultado da promise
})