// OBJETOS

// objetos são coleções de propriedades, e uma propriedade é uma associação entre um nome (ou chave) e um valor. Um valor de propriedade pode ser uma função, que é então considerada um método do objeto.
// propiedades são como: imagine que voce tenha um carro. ele pode ter muitas caracateristicas(propiedades) como modelo, cor ano, qnt de portas, etc. cada uma dessas caracteristicas é uma propriedade do carro.

// antes de fazer quero explicar a diferença entre uma entidade(no banco de dados) e um objeto. A entidade é o molde/tabela no banco, enquanto, o objeto é um item especifico dessa entidade (ou de qualquer outra coisa, mesmo que não vá para o banco, como configurações, respostas de API, etc.)


// criando um objeto vazio
const obj = {}
console.log(obj) // {}


// criando um objeto com propriedades e metodos.
const user = {
  email: "thiago@email.com", // email é a chave, e thiago@email.com é o valor
  age: 19,
  name: { // podemos criar mais objs dentro de outro objeto
    first_name: "Thiago", //snaker_case 
    surName: "Pacheco", //camelCase
  },
  address: {
    street: "Rua 1",
    number: 123,
    city: "Paraná",
    postal_code: "12345-678",
  },
  message: () => { // podemos criar metodos dentro de um objeto, que são funções que pertencem a esse objeto
    console.log("Olá, thiago")
  },
}
// muito comum usar o CamelCase para variaveis e funções, e o snake_case para propriedades de objetos. mas isso não é uma regra, apenas uma convenção.


// acessando propriedades e metodos usando a notação de ponto.
console.log(user.email) // thiago@email.com

// acessando uma propriedade dentro de um objeto que está dentro de outro objeto.
console.log(user.name.first_name) // Thiago
console.log(user.address.postal_code) // 12345-678

// acessando um método de um objeto.
user.message() // Olá, thiago



// notação de colchetes
console.log(user["email"]) // thiago@email.com
console.log(user["name"]["first_name"]) // Thiago
console.log(user["address"]["postal_code"]) // 12345-678
user["message"]() // Olá, thiago



// podemos usar o postalCode que esse tipo de nomeação é chamado de camelCase, onde a primeira palavra é minuscula e as demais começam com maiuscula. ou usar postal_code que é chamado de snake_case, onde todas as palavras são minusculas e separadas por underline. ou ainda usar postal-code que é chamado de kebab-case, onde todas as palavras são minusculas e separadas por traço. a escolha do tipo de nomeação vai depender do contexto, mas o camelCase é o mais usado em JS.

// Sempre que você vir {}, pense "é 1 pacote com propriedades nomeadas ou um dicionário"; sempre que vir [], pense "é uma lista de itens para percorrer com for...of, .map(), .filter() ou .reduce()". E quase sempre no Back-end e no Front-end eles trabalham juntos: um Array de Objetos ([ { ... }, { ... } ])!