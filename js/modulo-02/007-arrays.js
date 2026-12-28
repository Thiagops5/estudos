// ARRAY
// array é uma coleção ordenada de valores
// possui indices que os ordena do 0 até o final da lista

// [] - array
// {} - objeto. tudo são objetos no js


// criando arrays com construtor
const newArray = new Array(10)
console.log(newArray) // retorna [ <10 empty items> ] pois tem 10 itens vazios
console.log(newArray.length) // retorna 10 pois tem 10 itens, mesmo que vazios

// criando array
let fruits = ['apple', 'banana', 'orange']
console.log(fruits) // retorna [ 'apple', 'banana', 'orange' ]

// acessando posição especifica
console.log(fruits[0]) // retorna apple

// acessando posição que não existe
console.log(fruits[7]) // retorna undefined pois não existe a posição 7 no array

// acessando o ultimo item do array dinamicamente
console.log(fruits[fruits.length - 1]) // retorna orange pois pega o ultimo item do array
// sempre menos 1 pois o array começa do 0 e não do 1

// adicionando e removendo itens do array
let users = []

// adiciona um item no final do Array
users.push("Rodrigo")
users.push("Marcos")
users.push("João")

// adiciona um item no inicio do Array
users.unshift("Ana")

// Remove do inicio do array
users.shift()

// Remove do final do array
users.pop()

console.log(users)



let fruit = ["Apple", "Banana", "Orange"]

// Verifica se um item existe no Array
console.log(fruit.includes("Apple")) // true pois o Apple existe na lista

// estrutura que dá para fazer com isso
if (fruit.includes("Lemon") !== true) {
   fruit.push("Lemon")
} else {
   fruit
}

console.log(fruit)

