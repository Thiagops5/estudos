// 1. Metodos de arrays

// 1.1 map() - chama a função de callback  recebida por parametro para cada elemento do array original em ordem, e cria um novo array com os resultados da chamada de uma função para cada elemento do array.

const products = ["teclado", "mouse", "monitor"]

// percorrendo os itens do array com map() 
products.map((product) => {
  console.log(product) // retorna cada item do array
})


// sintaxe reduzida
products.map((product) => console.log(product)) // retorna cada item do array


// utilizando o novo objeto retornado
const formated = products.map((product) => {
  // return product.toUpperCase() // retorna cada item do array em maiusculo

  return {
    id: Math.random(),
    description: product,
  }
})
console.log(formated) 

// melhor pratica é usar o array no plural e o objeto no singular, para ficar mais claro que o array tem varios objetos e cada objeto é um item do array.