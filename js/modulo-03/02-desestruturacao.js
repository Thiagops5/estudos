//  desestruturação de arrays e objetos(desestructuring assigment)


const data = ["Thiago Pacheco", "thiagopacheco@gmail.com"]

// destruturando array
const [username, email] = data
console.log("nome:", username)
console.log("email:", email)


const fruits = ["Banana", "Apple", "orange"]

// desestruturar somente o primeiro.
const [banana] = fruits
console.log(banana)

// ignirando o primeiro na desestruturação
const [ , apple] = fruits
console.log(apple)


// ignorando o primeiro e segundo
const [ , , orange] = fruits

// ou pode usar o index
console.log(fruits[2])

// desestruturando objetos
 const product = {
  description: "teclado",
  price: 150
 }

 const { description, price} = product
 console.log("descrição:", description)
 console.log("preço: R$", price)

 // desestruturando objetos dentro de uma função
 function newProduct({description, price}) {
  console.log("### novo produto ###")
  console.log("descrição:", description)
  console.log("preço: R$", price)
 }

 newProduct({
  description: "mouse", 
  price: 50,
})
// ajuda para evitar erros na posição de parametros