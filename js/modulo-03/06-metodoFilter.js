// 1.2 filter() - cria um novo array com todos os elementos que passaram no teste implementado pela função fornecida.

const words = ["javaScript", "HTML", "CSS", "React", "NodeJS"]

const result = words.filter((word) => word.length > 4) // retorna um novo array com os itens que passaram no teste, ou seja, que tem mais de 4 caracteres

console.log(result) // retorna um novo array com os itens que passaram no teste, ou seja, que tem mais de 4 caracteres


const products = [
  {
    description: "teclado",
    price: 150,
    promotion: true
  },
  {
    description: "mouse",
    price: 50,
    promotion: false
  },
  {
    description: "monitor",
    price: 300, 
    promotion: true
  },
]

const promotion = products.filter((product) => product.promotion === true) // retorna um novo array com os itens que passaram no teste, ou seja, que tem a propriedade promotion igual a true

console.log(promotion) // retorna um novo array com os itens que passaram no teste, ou seja, que tem a propriedade promotion igual a true