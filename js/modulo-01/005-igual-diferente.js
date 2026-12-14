// igual a e diferente de
let one = 1
let two = 2

console.log("igual a")
console.log(one == two) // igual a, retorna false
console.log(one == "1") // igual a, retorna true, pois o JavaScript converte implicitamente a string "1" em number 1


console.log("diferente de")
console.log(one != two) // diferente de, retorna true


// se quiser comparar o valor e o tipo de dado, use o === e !==, que são chamados de estritamente igual a e estritamente diferente de
console.log(one === 1) // estritamente igual a, retorna true, pois o tipo de dado é o mesmo

console.log(one === "1") // estritamente igual a, retorna false, pois o tipo de dado é diferente
console.log(one !== "1") // estritamente diferente de, retorna true, pois o tipo de dado é diferente