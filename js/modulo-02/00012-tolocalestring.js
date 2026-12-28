// toLocaleString() 
// O toLocaleString() é um método que retorna uma string com a representação da data e hora de acordo com a localidade especificada.

let date3 = new Date("May 8, 2026 03:30:00")
console.log(date3.toLocaleString()) // retorna a data e hora em formato de string local (08/05/2026, 03:30:00)

// adicionando localidades
console.log(date3.toLocaleString("en-US"))  // retorna a data e hora em formato de string local (5/8/2026, 3:30:00 AM)

console.log(date3.toLocaleString("pt-BR", {
  dateStyle: "short", // short(), medium, long, full
}))

console.log(date3.toLocaleString("pt-BR", {
  day: "2-digit", // 2-digit, numeric
  month: "2-digit", // 2-digit, numeric, long, short, narrow
  year: "numeric", // 2-digit, numeric
}))


let amount = 12.5
console.log(amount.toLocaleString("pt-BR", {
  style: "currency", // decimal, currency, percent
  currency: "BRL", // BRL, USD, EUR, JPY
})) // retorna o valor formatado em moeda (R$ 12,50)



//fim do modulo, vá até os projetos no  02-projeto-refound para conferir o meu projeto pratico desse modulo