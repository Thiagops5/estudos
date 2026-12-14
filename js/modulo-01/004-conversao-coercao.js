/* 
- conversão de tipos de dados: quando transforma explicitamente um tipo de dado em outro como number para string
*/

console.log(typeof "9") // string
console.log(typeof Number("9")) // number
console.log(typeof String(9)) // string

let age = 20
console.log(typeof age.toString()) // tranforma em string
console.log(typeof String(age)) // tranforma em string



let option = 1
console.log(Boolean(option)) // tranforma em boolean e emprime true or false


// - coercão de tipos de dados: quando o JavaScript transforma implicitamente um tipo de dado em outro, como number para string, sem que você precise fazer isso manualmente. Por exemplo, quando você usa o operador + para concatenar uma string e um número, o JavaScript converte automaticamente o número em uma string antes de realizar a operação.

console.log("9" + 5) // 95, ele coverte o 5 em string e concatena com a string "9"