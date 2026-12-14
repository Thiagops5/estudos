// arrow function (função de seta ou flecha)
// em resumo, a arrow function é uma forma mais curta de escrever funções em JavaScript, e ela também tem algumas diferenças em relação às funções tradicionais, como o comportamento do "this".

const showMessage = () => {
  console.log("ola")
}

console.log(showMessage)
showMessage()


const showMessage2 = (name) => {
  console.log(`Ola, ${name}`)
}

showMessage2("Maria")


// podemos simplificar ainda mais a arrow function quando ela possui apenas um parametro e apenas uma linha de código, nesse caso podemos remover os parenteses do parametro e as chaves da função, ficando assim:
const showMessage3 = name => console.log(`Ola, ${name}`)
showMessage3("João")


