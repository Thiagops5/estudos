// 1.5 metodo every() - testa se todos os elementos de um array passam em um teste implementado pela função fornecida. Retorna true se todos os elementos passarem no teste, caso contrário, retorna false.

// exemplo de array de idades
const ages = [18, 33, 16, 40]

// verifica se todas as idades são maiores ou iguais que 18
const allAdults = ages.every((age) => age >= 18)
console.log(allAdults) // retorna false, pois o elemento 16 não é maior ou igual a 18

// 1.6 metodo some() - testa se ao menos um elemento do array passa no teste implementado pela função fornecida. Retorna true se algum elemento passar no teste, caso contrário, retorna false.

// exemplo de array de idades
const ages2 = [15, 33, 39, 40]

const result = ages2.some((age) => age < 18)
console.log(result) // retorna true, pois o elemento 15 é menor que 18