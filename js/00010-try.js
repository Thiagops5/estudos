// usando por exemplo um
// console.log(result) // vai dar erro pois result não existe

// o try catch é usado para tratar erros de forma controlada
try {
  // TENTA executar algo
  console.log(resultado)
} catch (error) {
  // captura o erro para tratar
  console.log("não foi possível executar a operação, tente mais tarde", error) // vai mostrar o erro no console
} finally {
  // sempre vai executar, independente de ter dado erro ou não
  console.log("finalizando a operação")
} 

let result = 0

try {
  if (result === 0) {
    throw new Error ("o valor é igual a zero")
  }
} catch (error) {
  console.log(error)
} finally { // o finally é opcional
  console.log("finalizando a operação")
}