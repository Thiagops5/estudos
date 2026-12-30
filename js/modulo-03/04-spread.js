// spread(espalhar) permite que um objeto iterável, como uma expressão de array ou uma string seja expandido para ser usado onde zero ou mais argumentos (para chamadas de função) ou elementos (para arrays literais). Também pode ser usado para espalhar propriedades de um objeto em outro objeto literal.

const numbers = [1, 2, 3, 4, 5]

// Spread
 // retorna os valores sem ser em um array 
console.log(...numbers)


// criando objetos
const data = [
  {
    name: "Thiago Pacheco",
    email: "thiagopacheco@example.com",
    avater: "t.png"
  },
    {
    name: "João Pacheco",
    email: "joaopacheco@example.com",
    avater: "j.png"
  },
]

console.log(data) // retorna os valores em um array com varios objetos

// Spread
console.log(...data) // retorna os valores sem ser em um array, mas cada objeto separado por virgula

