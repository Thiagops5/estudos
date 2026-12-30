
// default export - função exportada pro padrão default, ou seja, só pode ter uma função exportada por padrão por arquivo, e não precisa ser importada com o mesmo nome, pode ser importada com qualquer nome.
export default function subtraction(a, b) { 
  return a - b
}

// named export - função exportada com nome, ou seja, pode ter várias funções exportadas por nome por arquivo, e precisa ser importada com o mesmo nome.
export function sum(a, b) {
  return a + b
}

// named export - função exportada com nome no final do arquivo
function multiply(a, b) {
  return a * b
}



export { multiply } // exportando a função multiply de outra forma