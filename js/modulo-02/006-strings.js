// 1. Textos maiusculos e minúsculos

let message = "estou estudando os fundamentos do JavaScript";

// texto exibino normal
console.log(message);

// 1.1 Exibir o texto em maiúsculo atravez de um metodo
console.log(message.toUpperCase()) // metodo pois tem ()


// 1.2 Exibir o texto em mainúsculo
console.log(message.toLocaleLowerCase())


// 2. Comprimento de uma String atravez de uma propiedade
console.log(message.length)
// muito usado em campos de criação de senha em que tem como requisito uma senha tenha pelo menos 6 digitos. Exemplo:
let password = "senha"
if (password.length > 6) {
  console.log("password aceito")
} else {
  console.log("senha com menos de 6 digito, faça novamente")
}


// 2.1 Quantos digitos tem um numero, precisa converter para string para depois medir o tamanho
let value = 12345
console.log(String(value).length)
// ou tembem
console.log(value.toString().length)


// 3. Substituindo parte do texto
console.log(message.replace("JavaScript", "javascript"))


// 3.1 Extraindo uma parte da string (start, end)
console.log(message.slice(0, 5)) // da primeira a 5  caractere

// 3.2 Extraindo uma parte da string de tras para frente
console.log(message.slice(-11))

// 4. Remove espaços em branco no inicio e no final da string
let textWithSpace = "     Texto de exemplo    "
console.log(textWithSpace.trim()) //muito usado em cadastro e logins de emails 
// uma curiosidade que não sabia é que senhas podem conter espaços e por isso não se deve retirar ou bloquear espaços pois é uma melhor pratica. 
// NUNCA SE ALTERA A SENHA DO USUARIO EM SILENCIO

// 4.1 Para emails se usa normalmente
console.log(textWithSpace.trim().toLowerCase()) // essa é uma boa pratica pois retira espaços no inicio e fim e coloca todos os caracteres em minusculo



// 5. COMO MANIPULAR E COMPLETAR STRING
// muito comum em cartões, que os primeiros digitos fiquem visiveis e os qutro ultimos fique ocultos
const creditCard = "1234567812344928"
// console.log (creditCard.length)

// 5.1 Pega os ultimos 4 digitos
const lastDigits = creditCard.slice(-4)
// console.log(lastDigits)

// 5.2 padStart preenche a string do inicio
const maskNumber = lastDigits.padStart(creditCard.length, "X")
console.log(maskNumber)

// 5.3 padEnd preenche a string no final do que está faltando
const number = "1234"
console.log(number.padEnd(10, "#"))


// 6. Separando e unindo strings

// 6.1 Separar String
let text = "Estudar, Aprender, Praticar"
let separate = text.split(",") // o parametro é onde vai cortar que vai ser (",")
console.log(separate)

// 6.2 Outra forma
console.log(message.split(" ")) // separa onde tiver espaços

// 6.3 Unir String
let joined = separate.join(" - ") // vai mostra os separados dividido pelo parametro entre ()
console.log(joined)


// 7. Encontrando um conteudo no texto

//7.1 obtem a posição da palavra (a partir de que caractere ele aparece)
console.log(message.indexOf("estudando")) // 6
console.log(message.indexOf("javascript")) // -1 ou erro
//quando retorna -1 é por que não encontrou, pois o js é case sensitive

// 7.2 Verifica se existe a palavra/trecho na string
console.log(message.includes("JavaScript")) 
// se não tiver certeza de maiusculos e minusculos use o toLowerCase. Exemplo:
console.log(message.toLowerCase().includes("javascript"))


