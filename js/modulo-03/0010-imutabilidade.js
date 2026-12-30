// IMUTABILIDADE

// Imutabilidade é um conceito que diz que uma vez criado, um objeto não pode ser alterado. 
// Ou seja, quando você cria um objeto, você não pode alterar suas propriedades ou métodos. 
// Se você quiser alterar alguma coisa, você precisa criar um novo objeto com as alterações desejadas.

const adress1 = {
  street: "Rua A",
  number: 123,
  city: "São Paulo",
  state: "SP"
}

const adress2 = adress1 // referencia o mesmo objeto na memoria, e não uma copia
adress2.street = "Rua B" // altera o objeto original
console.log(adress1) // retorna { street: 'Rua B', number: 123, city: 'São Paulo', state: 'SP' }
console.log(adress2) // retorna { street: 'Rua B', number: 123, city: 'São Paulo', state: 'SP' }

// o adress1 não sera uma copia do adress2, mas sim uma referencia ao mesmo objeto na memoria, ou seja, quando voce altera o adress2, voce esta alterando o adress1 tambem, pois eles apontam para o mesmo objeto na memoria.

const adress3 = { ...adress1, number: 456 } // cria uma copia do objeto adress1, e nao uma referencia ao mesmo objeto na memoria
adress3.street = "Rua C" // altera o objeto adress3, mas nao altera o objeto adress1, voce pode mudar dentro ou fora do objeto
console.log(adress1) // retorna { street: 'Rua B', number: 123, city: 'São Paulo', state: 'SP' }
console.log(adress3) // retorna { street: 'Rua C', number: 456, city: 'São Paulo', state: 'SP' }
console.log(adress1 === adress3) // retorna false, pois adress1 e adress3 sao objetos diferentes na memoria, ele fez uma copia do adress1

// exemplo com arrays
const list1 = ["apple", "banana", "orange"]
const list2 = list1 // referencia o mesmo array na memoria, e nao uma copia
list2.push("grape") // altera o array original
console.log(list1) // retorna [ 'apple', 'banana', 'orange', 'grape' ]
console.log(list2) // retorna [ 'apple', 'banana', 'orange', 'grape' ]

const list3 = [...list1, "kiwi"] // cria uma copia do array list1, e nao uma referencia ao mesmo array na memoria
list3.push("mango") // altera o array list3, mas nao altera o array list1
console.log(list1) // retorna [ 'apple', 'banana', 'orange', 'grape' ]
console.log(list3) // retorna [ 'apple', 'banana', 'orange', 'grape', 'kiwi', 'mango' ]
console.log(list1 === list3) // retorna false, pois list1 e list3 sao arrays diferentes na memoria, ele fez uma copia do list1
 
// - Se você muta o objeto (estado.nome = "Novo"): a referência na memória       continua a mesma (estadoAnterior === estadoAtual dá true), então o React acha que nada mudou e não atualiza a tela.
// - Se você cria um novo objeto (setEstado({ ...estado, nome: "Novo" })): a referência mudou (estadoAnterior !== estadoAtual dá true), então o React sabe na hora que houve alteração e re-renderiza o componente sem precisar comparar campo por campo!

// O benefício é que, como os dados imutáveis podem determinar facilmente se ocorreram alterações, isso também ajuda a determinar quando um componente deve ser renderizado novamente. 





// Exemplo com objeto aninhado (book + author)
const book = {
  title: "Objetos Imutáveis",
  category: "JavaScript",
  author: {
    name: "Rodrigo",
    email: "rodrigo@email.com",
  },
}

// Aplicando imutabilidade (copiando book e também o objeto aninhado author)
const updateBook = {
  ...book,
  title: "Criando um Front-end moderno com HTML",
  category: "HTML",
  author: {
    ...book.author,
    name: "Thiago",
  },
}

console.log(book) // objeto original permanece intacto
console.log(updateBook) // novo objeto com as alterações



const {category, ...bookWithoutCategory} = book // desestruturando o objeto updateBook, pegando a propriedade category e o resto do objeto sem a propriedade category
console.log(bookWithoutCategory) // retorna o objeto sem a propriedade category