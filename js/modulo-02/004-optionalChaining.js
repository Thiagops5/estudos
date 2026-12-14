// ENCADEAMENTO OPCIONAL (OPTIONAL CHAINING)

// O encadeamento opcional (?.) é uma forma de acessar propriedades de objetos que podem não existir, evitando erros de referência. Ele permite que você acesse propriedades aninhadas de um objeto sem precisar verificar se cada nível do objeto existe.
// util quando propiedade é opcional e não pode contar com que ela exista. se não existir, o valor retornado será undefined, e não vai quebrar o código.

const user = {
  id: 1,
  name: "Thiago",
  adress: {
    street: "Rua 1",
    number: 123,
    city: "Paraná",
    // geo: {
    //   lat: -23.55052,
    //   lng: -46.633308
    // },
  },
  message: function () {
    console.log(`Olá, ${this.name}!`)
  }
}

console.log(user.adress.geo.lat) // dá erro, pois a propiedade geo não existe
console.log(user?.adress?.geo?.lat) // undefined, pois a propiedade geo não existe, mas não dá erro, pois usamos o encadeamento opcional (?.)

user.message?.() // Olá, Thiago! - chama o método message, mas se ele não existir, não dá erro, pois usamos o encadeamento opcional (?.)