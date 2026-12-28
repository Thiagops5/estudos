// CALLBACK FUNCTION
// uma função de callback é uma função que é passada como argumento para outra função e é executada depois que a função externa é concluída. 
// em outras palavras, uma função de callback é uma função que é chamada de volta (ou seja, executada) em algum ponto no futuro, geralmente após a conclusão de uma operação assíncrona.


 function execute(teskName, callback) {
  console.log(`Executando a tarefa: ${teskName}`)

  callback() // chamando a função de callback sempre é ela que executou em todas e se invertermos a ordem ela vai executar o callback primeiro e depois a função principal, mas o ideal é sempre colocar a função de callback no final da função principal para que ela seja executada depois que a função principal for concluída
 }


 function callback(){
  console.log("tarefa finalizada")
 }

// passou a função callback como um parametro no console.log
 execute("Fazer o café", callback)


 // criando a função no propio parametro(Função anonima)
 execute("upload de arquivo", function(){
  console.log("Função de callback com uma função anônima")
 })

// utilizando Arrow Function
 execute("Excluindo arquivo...", () => {
  console.log("Função de callback com uma arrow function")
 })

  // encurtando com arrow function de uma linha
  execute("Salvando...", () => console.log("Função de callback com uma arrow function em uma linha"))


  // fim do modulo 1, vá até os projetos no  01-projeto-convert para conferir o meu projeto pratico desse modulo