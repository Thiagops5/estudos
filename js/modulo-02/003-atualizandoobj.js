

const product = {
  name: 'Notebook',
  quantity: 10,
}

// acessando propiedade
console.log(product.name) // Notebook
console.log(product.quantity) // 10


// atualizando o valor de uma propiedade
product.quantity = 90
console.log(product.quantity) // 90
// não altera console.log anteriores


// notação de colchetes
product['quantity'] = 100
console.log(product)