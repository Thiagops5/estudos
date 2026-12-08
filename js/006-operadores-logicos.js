// Operadores logicos

let email = true
let senha = true


// AND (E) &&
console.log(email && senha) // true, pois ambos são true

// OR (OU) || 
console.log(email || senha) // true, pois pelo menos um é true

// NOT (NÃO) !
console.log(!email) // false, pois o email é true e o ! inverte o valor

// voce pode combinar
let isAdmin = true
console.log(email && senha || isAdmin) // true, pois o email e a senha são true e o isAdmin também é true, então o resultado final é true
