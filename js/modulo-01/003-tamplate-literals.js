// Template literals (template strings, interpolação de strings)
let userName = "Alice"
let email = "alice@email.com"

// Passae mais de um parametro
console.log(userName, email, "teste")



// concatenar texto com +
let message = "Olá, " + userName + "! Seu email é: " + email + "."
console.log(message)

// usando template literals
let message2 = `Olá, ${userName}! Seu email é: ${email}.`
console.log(message2)

//dentro do console.log também é possível usar template literals
console.log(`Olá, ${userName}! Seu email é: ${email}.`)

