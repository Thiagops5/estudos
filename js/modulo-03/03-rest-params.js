// Rest params (...) permite representar um número indefinido de argumentos como um array.

function value(a){
  console.log(a)

}


value(2, 3, 4, 5, 6, 7, 8, 9) // retorna apenas o primeiro valor

function values(a, ...rest){ // pode usar qualquer nome em vez de rest, muito comum usar args, mas o importante é que seja precedido de 3 pontos (...)
  console.log(a) // retorna o primeiro valor
  console.log(rest) // retorna todos os valores em um array
  console.log(...rest) // retorna os valores sem ser em um array
}


values(2, 3, 4, 5, 6, 7, 8, 9) // retorna o primeiro valor e o resto em um array


// muito util  quando voce tem um cenario que tem parametro que quer nomear e outros que quer passar como array, e daí se usa o rest params para pegar o resto dos parametros e colocar em um array, evitando erros de posição de parametros.