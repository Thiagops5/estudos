import subtrair, {multiply, sum} from "./0012-modulos-export.js"
// se for importar tudo troque o { multiply, sum} por um * e coloque um nome para o objeto, por exemplo: import * as math from "./0012-modulos-export.js" e depois é só chamar a função assim: math.multiply(2, 3) ou math.sum(2, 3) 

console.log(sum(2, 3)) // 5
console.log(multiply(2, 3)) // 6
console.log(subtrair(2, 3)) // -1 não importa o nome da função, pois ela foi exportada como default, então pode ser importada com qualquer nome.

// se acaso não funcionar tem que ir no html e colocar type="module" na tag script, para que o navegador saiba que é um modulo e não um script normal.


