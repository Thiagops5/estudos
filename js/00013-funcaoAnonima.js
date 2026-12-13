// Função anonima (funções que não possuem nomes)


const showMessage1 = function () {
  return "olá, Thiago"
}

console.log(showMessage1()) // ele vai executar a função da constante


//e podemos usar ela igual a uma função normal passando parametros
const showMessage2 = function (nome) {
  return "Ola," + nome
}


console.log(showMessage2("thiago"))