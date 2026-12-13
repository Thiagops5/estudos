// funções são como um controle de videogame que tem o botão de ir para frente que reutilizamos sempre que precisamos dela.
// o mesmo ocorre nas funções que que são blocos de codigos que são reutilizaveis que sempre que forem usados novamente é só chamar o nome da função em vez de ficar toda hora escrevendo o bloco de codigo

function frente (){
 console.log("vá para frente")
}
frente()


// isso abre infititas possibilidades para que em vez de ficar repetindo codigo de erro, de ficar 


// a pratica mais comum é usando  return que voce consegue usar ele de n formas alem do console.log
function soma (a,b) {
  return `o valor somado eh ${a+b}`
}
console.log(soma(7,8))


/* 
são divididos em parametros e argumentos
 - parametros é a variavel que vai receber o valor
 - argumentos é o valor que vai ser passado para a variavel
*/

//parametro username
function message(username) {
  console.log("ola", username)
}
// o username é uma variavel de escopo vazia e sem valor, se voce atribuir um valor fora dela como colocar um
// let username = "Thiago" não vai mudar nada na função pois ela não puxa dados de fora dela

message("rodrigo") // argumento é o rodrigo



// a ordem tambem importa
function joinText(text1, text2, text3 = " ") { 
  console.log(text1, text2, text3)
}
joinText("thiago", "pacheco", "Santos")
// ele vi imprimir nessa ordem e se trocar o thiago pelo pacheco ele inverte as ordens pos ele é fixo na função

// podemos colocar igual eu coloquei no text3 que se acaso não tiver valor colocado na 2 ele ira retornar somente 1 espaço em vez de um erro de undefined


// outra forma tambem é usar o return como mencionado anteriormente mas em vez de chamarms o console.log usamos uma variavel que usa a função e depois usamos o console.log. exemplo:
 function sum(a,b) {
  let req = a + b
  return req
 }

 // usamos uma variavel que chama a função em vez de usarmos um console.log direto
 let res = sum(18,5)
 console.log(res)


// outra coisa tambem é que ela tambem tem o comportamento de hoisting que faz com que mesmo que a função esteja declarada depois do console.log ela ainda assim funcione, exemplo:
console.log(sum2(5,5))

  function sum2(a,b) {
    return a + b
  }



  // e tambem voce pode criar uma função dentro de outra função, exemplo:
  function sum3(a,b) {
    function sum4(c,d) {
      return c + d
    }
    return sum4(a,b)
  }

  console.log(sum3(5,5))

  // mas não pode usar o sum4 fora da função e chamar ela pois ela só existe no escopo do sum3