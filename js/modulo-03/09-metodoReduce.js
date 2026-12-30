// 1.7 metodo reduce() - aplica uma função a um acumulador e a cada valor do array (da esquerda para a direita) para reduzi-lo a um único valor.

// parametros:
// - array original(values)
// - acumulador(accumulator) - acumula o callback retornado. É o valor retornado na última invocação do callback, ou o valor inicial, se fornecido.
// - valor da iteração(currentValue) - o elemento atual que está sendo processado no array.
// - valor inicial (0)
// - índice do elemento atual (index) - opcional

const values = [1, 2, 3, 4, 5]

const sum = values.reduce((accumulator, currentValue, index) => {
  console.log("acumulador:", accumulator) // retorna o valor do acumulador
  console.log("valor da iteração:", currentValue) // retorna o valor da iteração
  console.log("índice:", index) // retorna o índice do elemento atual


  console.log("SOMA:", accumulator + currentValue) // retorna a soma do acumulador com o valor da iteração
  console.log("---------------")


  return accumulator + currentValue // retorna a soma do acumulador com o valor da iteração
}, 0) // valor inicial do acumulador

console.log("Resultado final:", sum) // retorna o resultado final da soma de todos os valores do array