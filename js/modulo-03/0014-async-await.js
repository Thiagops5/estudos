// ASYNC AWAIT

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

async function fetch() {
  try {
  const response = await asyncFunction() // chamando a função que retorna uma promise
  console.log(response) // retorna uma promise pendente
  } catch (error) {
    console.log("error:", error) // retorna o erro caso a promise seja rejeitada
  } finally {
    console.log("Operação finalizada") // executa independente do resultado da promise
  }
}

// ou
// const fetch = async () => {
//   const response = await asyncFunction() // chamando a função que retorna uma promise
//   console.log(response) // retorna uma promise pendente
// }

fetch() // chamando a função fetch que chama a função asyncFunction



