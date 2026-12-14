// ACESSANDO OBJETOS


const user = {
  name: "Thiago",
  message: function () {
    // duas formas de acessar uma propiedade de um objeto dentro de um método desse objeto. usando o this ou usando o nome do objeto.
    console.log(`Olá, ${user.name}`) 
    console.log(`Olá, ${this.name}`) // não funciona se for uma arrow function
  }
}

user.message() // Olá, Thiago