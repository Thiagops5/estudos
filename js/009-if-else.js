// IF (se)

let hour = 14

if (hour < 12) {
  console.log("Bom dia!")
  console.log("Tenha um bom dia!")
}


if (hour < 12) 
  console.log("Bom dia!")
  console.log("Tenha um bom dia!")
// o if sem chaves só vai executar a primeira linha, então a segunda linha vai ser executada independente do if, então o resultado vai ser "Bom dia!" e "Tenha um bom dia!" mesmo que a hora seja maior que 12




// IF ELSE (senão)


let age = 17

if (age >= 18) {
  console.log("Voce pode dirigir!")
} else {
  console.log("Voce não pode dirigir!")
} // else não precisa de teste logico pois já passou no if


// ELSE IF (senão se)
let hour2 = 14

if (hour2 <= 12) {
  console.log("Bom dia!")
} else if (hour2 > 12 && hour2 <= 18) { // no else if voce coloca condição
  console.log("Boa tarde!")
} else { // neste else não precisa de condição pois já passou no if e no else if
  console.log("Boa noite!")
}

// o problema de não usar o else if é que ele vai executar todos os ifs, então se a hora for 14, ele vai executar o primeiro if e o segundo if, então vai imprimir "Bom dia!" e "Boa tarde!", então é importante usar o else if para que ele só execute um dos blocos de código



/*
DICA DE CLEAN CODE E MUITA ATENÇÃO A ISSO (muitos else if):
Se um bloco tiver muitos "else if", normalmente é sinal de que vale refatorar
para melhorar a leitura e a manutenção. Boas alternativas:
- Extrair a lógica de cada caso para funções pequenas e com nomes claros.
- Usar Early Return (retornar logo no "if" dentro de uma função, evitando "else").
- Usar um objeto de mapeamento (lookup table) quando comparar a mesma variável
  com vários valores fixos.

Obs: para 2 ou 3 condições simples, if / else if / else direto é totalmente válido.
*/


// explicação rapida de case

let option = 2

switch (option) {
  case 1:
    console.log("Voce escolheu a opção 1")
    break
  case 2:
    console.log("Voce escolheu a opção 2")
    break
  case 3:
    console.log("Voce escolheu a opção 3")
    break
  default:
    console.log("Voce não escolheu nenhuma opção válida")
}

// o switch é uma forma de simplificar o if else if else, mas ele só funciona com valores fixos, então se voce quiser usar uma condição mais complexa, voce deve usar o if else if else, e tambem o switch é mais lento que o if else if else, então use o switch apenas quando tiver muitos casos fixos para comparar, seria usado em escolha de opções como um menu