// DATA E HORA


console.log(new Date()) // retorna a data e hora atual do sistema
// se for o node ele vai pegar a data e hora padrao utc. pois ele formata o objeto usando .toISOString() por padrão, que sempre mostra em UTC (Z)
// se for o navegador ele vai pegar a data e hora do sistema local, pois ele formata o objeto usando .toString() por padrão, que usa a representação local do navegador, mostrando no fuso horário do seu Windows (ex: GMT-0300 (Horário Padrão de Brasília)).
console.log(new Date(0)) // retorna a data e hora do timestamp 0, que é 1 de janeiro de 1970 00:00:00 UTC (no NODE)

console.log(new Date().getTime()) // retorna o timestamp atual do sistema, que é a quantidade de milissegundos desde 1 de janeiro de 1970 00:00:00 UTC


// data e hora especifica
console.log(new Date(2026, 4, 8, 3, 30, 0)) 
// retorna a data e hora especificada (ano, mês(0-11), dia, hora, minuto, segundo)

// data e hora especifica em formato String
console.log(new Date("2026-05-08T03:30:00.000Z"))


console.log(new Date("May 8, 2026 03:30:00")) // retorna a data e hora especificada em formato String (ano, mês(0-11), dia, hora, minuto, segundo)

let date = new Date("2026-08-05T03:30:00.00")
console.log(date.getDay()) // retorna o dia da semana (0-6) 
// sendo 0 Domingo, 1 Segunda-feira, 2 Terça-feira, 3 Quarta-feira, 4 Quinta-feira, 5 Sexta-feira, 6 Sábado

// retorna o dia do mês (1-31)
console.log(date.getDate())

// mes 
console.log(date.getMonth()) // retorna o mês (0-11) 
// sendo 0 Janeiro, 1 Fevereiro, 2 Março, 3 Abril, 4 Maio, 5 Junho, 6 Julho, 7 Agosto, 8 Setembro, 9 Outubro, 10 Novembro, 11 Dezembro

//ano getFullYear() retorna o ano (4 dígitos)
// hora getHours() retorna a hora (0-23)
//minuto getMinutes() retorna o minuto (0-59)
// segundo getSeconds() retorna o segundo (0-59)

let newdate = new Date("May 8, 2026 03:30:00")

// Modificando a data e hora
newdate.setFullYear(2027) // modifica o ano para 2025
newdate.setMonth(11) // modifica o mês para Dezembro (11)
newdate.setDate(25) // modifica o dia para 25
newdate.setHours(15) // modifica a hora para 15
newdate.setMinutes(45) // modifica o minuto para 45
newdate.setSeconds(30) // modifica o segundo para 30

console.log(newdate)


// formatando data e hora
let date2 = new Date("May 8, 2026 03:30:00")

// formatando a data para exibir com 2 digitos
let day = date2.getDate().toString().padStart(2, "0")
console.log(day) 

// formatando o mes para exibir com 2 digitos
let mouth = (date2.getMonth() + 1).toString().padStart(2, "0")
console.log(mouth) 

let year = date2.getFullYear()
let hour = date2.getHours()
let minute = date2.getMinutes()
console.log(`${day}/${mouth}/${year} às ${hour}:${minute}`) // retorna a data formatada (08/05/2026)


// conversão de data e hora para string
console.log(date2.toDateString()) // retorna a data em formato de string (Fri May 08 2026)
console.log(date2.toTimeString()) // retorna a hora em formato de string (03:30:00 GMT-0300 (Horário Padrão de Brasília))


console.log(date2.toLocaleDateString()) // retorna a data em formato de string local (08/05/2026)
console.log(date2.toLocaleTimeString()) // retorna a hora em formato de string local (03:30:00)

