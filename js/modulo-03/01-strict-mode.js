// O strict mode(modo estrito) é uma funcionalidade do JavaScript que permite que você escreva um código mais seguro e confiável, evitando erros comuns e comportamentos inesperados. Ele pode ser ativado adicionando a string "use strict"; no início de um arquivo ou função.

  "use strict"; // ativa o modo estrito para essa função


// Quando o strict mode está ativado, algumas práticas que são permitidas no JavaScript normal são proibidas, como por exemplo:
function  showMessage() {

  let personName = "rodrigo" 
  console.log(personName)
}

showMessage() 
// vai dar certo sem o use strict pois usou por de tras dos panos o hoisting, não mostrando claramente o erro, mas com o use strict vai dar erro pois não declarou a variavel personName, mostrando claramente o erro.


class Studant {
  get points() {
    return 7
  }
}

let student = new Studant()

// tenta mudar uma propiedade somente leitura
// student.points = 10 // vai dar erro pois não é possivel atribuir um valor a uma propriedade somente leitura, mostrando claramente o erro.


console.log(student.points) // vai dar certo pois está apenas lendo o valor da propriedade somente leitura, mostrando claramente o erro.

// tenta deletar uma propiedade de um objeto que não posso deletar
// delete window.document

// function sum(a, a, c) { // vai dar erro pois não é possivel ter parametros com o mesmo nome, mostrando claramente o erro. mas só mostra o erro se tiver com o use strict ativo, se não ele vai somar e sobrepor o valor do primeiro a pelo segundo, mostrando claramente o erro.
//  return a + a + c
// }

