// For in e For of

// um for é nada mais que uma estrutura de repetição, ou seja, um loop

// For in - retorna o indice ou chave do objeto

// for basico
for (let i = 0; i < 10; i++) { //percorre os numeros de 0 a 9
  console.log(i) // Exibe o valor do indice(0, 1, 2, 3, 4, 5, 6, 7, 8, 9).
}

// objeto
let person = {
   name: "Thiago",
   sirname: "Pacheco", 
   email: "thiago.pacheco@example.com",

}




for (let property in person) { //percorre as propriedades do objeto person



  console.log(property) // Exibe o nome da propriedade(name, sirname, email).

  console.log(person[property]) // Exibe o conteudo da propriedade(Thiago, Pacheco, thiago.pacheco@example.com).


}

 // array(um objeto iteravel)
let students = ["Thiago", "Pacheco", "Rodrigo", "Marcos"]

for (let index in students) { //percorre os indices do array students

  // console.log(index) // Exibe o indice do array(0, 1, 2, 3).
  console.log(students[index]) // Exibe o conteudo do array(Thiago, Pacheco, Rodrigo, Marcos).
}


// FOR OF - retorna o valor do objeto ou array

for (let student of students) { //percorre os valores do array students
  console.log(student) // Exibe o valor do array(Thiago, Pacheco, Rodrigo, Marcos).
}
// ele vai puxar um valor por vez, por isso o nome da variavel criada é no singular, pois ele vai puxar um valor por vez, e não o array inteiro

// objeto(não é iteravel, não funciona com for of do metodo tradicional)
let user = {
  name: "Thiago",
  email: "thiago.pacheco@example.com"
}

// for (let value of user) { // Dá erro pois o objeto não é iteravel, não funciona com for of do metodo tradicional
//   console.log(value) 
// }

for (let value of Object.values(user)) { //percorre os valores do objeto user
  console.log(value) // Exibe o valor do objeto(Thiago, thiago.pacheco@example.com).
}