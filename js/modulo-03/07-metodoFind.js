// 1.3 metodo findindex() - retorna o índice do primeiro elemento que passa no teste implementado pela função fornecida. se não encontrar nenhum elemento que passe no teste, retorna -1.

const values = [4,6,8,12]

const index = values.findIndex((value) => value > 4) 
console.log(index) // retorna o índice do primeiro elemento que passa no teste implementado pela função fornecida, ou seja, que é maior que 4, que é o índice 1, que é o valor 6
console.log(values[index]) // retorna o valor do índice encontrado, que é o valor 6


// 1.4 metodo find() - retorna o valor do primeiro elemento que passa no teste implementado pela função fornecida. se não encontrar nenhum elemento que passe no teste, retorna undefined.

const values2 = [4,6,130,42]

const found = values2.find((value) => value > 10)
console.log(found) // retorna o valor do primeiro elemento que passa no teste implementado pela função fornecida, ou seja, que é maior que 10, que é o valor 130

// exemplo com objetos
const fruits = [
  {name: "Banana", quantity: 10 },
  {name: "Maçã", quantity: 25 },
  {name: "Laranja", quantity: 15}
]

const result2 = fruits.find((fruit) => fruit.name === "Maçã") // retorna o valor do primeiro elemento que passa no teste implementado pela função fornecida, ou seja, que tem o nome igual a "Maçã"
console.log(result2) // retorna o objeto que tem o nome igual a "Maçã"