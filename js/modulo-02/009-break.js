// break encerra a execução de um loop, seja ele for, while ou do while. Ele também pode ser usado em switch case para encerrar a execução de um case específico.

/*
let option = 3

switch (option) {
  case 1:
    console.log("cadastrar")
    break
  case 2:
    console.log("listar")
    break
  case 3:
    console.log("atualizar")
    break
  case 4:
    console.log("excluir")
    break
  default:
    console.log("opção inválida")
    break
}
// se tirar os breaks, ele vai executar todos apartir do case 3.
*/

// Utilizando o break para finalizar a repetição
for(let i = 0; i < 10; i++) {
  if (i === 5) {
    break // encerra a execução do loop quando i for igual a 5
  }


  console.log(i) // nem chega a exibir o 5, pois o break encerra a execução do loop quando i for igual a 5


}
