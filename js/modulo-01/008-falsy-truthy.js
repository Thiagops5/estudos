// FALSY quando o valor é considerado falso e TRUTHY quando o valor é considerado verdadeiro, usado em contexto em que um booleano é obrigatorio, como em condicionais ou loops
console.log("### EXEMPLOS DE FALSY ###")
console.log(false ? "verdadeiro" : "falso") // falso
console.log(0 ? "verdadeiro" : "falso") // falso
console.log(-0 ? "verdadeiro" : "falso") // falso
console.log("" ? "verdadeiro" : "falso") // falso
console.log(null ? "verdadeiro" : "falso") // falso
console.log(undefined ? "verdadeiro" : "falso") // falso
console.log(NaN ? "verdadeiro" : "falso") // falso

console.log("### EXEMPLOS DE TRUTHY ###")
console.log(true ? "verdadeiro" : "falso") // verdadeiro
console.log(1 ? "verdadeiro" : "falso") // verdadeiro
console.log("joao" ? "verdadeiro" : "falso") // verdadeiro
console.log(" " ? "verdadeiro" : "falso") // verdadeiro
console.log({} ? "verdadeiro" : "falso") // objetos são vazios verdadeiros 
console.log([] ? "verdadeiro" : "falso") // arrays são vazios verdadeiros

