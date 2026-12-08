// usando por exemplo um
// console.log(result) // vai dar erro pois result não existe

// o try catch é usado para tratar erros de forma controlada
try {
  // TENTA executar algo
  console.log(result)
} catch (error) {
  // captura o erro para tratar
  console.log("não foi possível executar a operação, tente mais tarde", error) // vai mostrar o erro no console
}