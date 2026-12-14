// 1. javaScript 
// 1.1 variaveis
// variaveis são armazenamentos temporarios
// como um armario sendo a memoria do computador e as gavetas sendo uma parte da memoria que usamos para guarda algo(ela pode guardar qualquer coisa) e voce precisa de organização e colocar nomes nelas. e voce pode mudar o conteudos delas ao longo do codigo
var a = 10; // cria a variavel
var b = 20;
console.log(a+b); // retorna 30

// mudando o valor de a
a = 50; // não precisa colocar var de novo, pois a variavel ja foi criada
console.log(a+b); // retorna 70 ela vai sempre mudando, usada para dados temporarios e variaves


// 1.2 case sensitive
// javaScript é case sensitive, ou seja, ele diferencia letras maiusculas e minusculas
var nome = "joao";
var Nome = "maria";
console.log(nome); // retorna joao
console.log(Nome); // retorna maria

// então lembre-se sempre de sempre usar o mesmo nome que voce criou a variavel, e uma dica é usar camelCase, ou seja, a primeira palavra com letra minuscula e as outras palavras com a primeira letra maiuscula, exemplo: nomeCompleto, idadeUsuario, etc

// let é uma forma de declarar variaveis, mas diferente do var, ela tem um escopo de bloco, ou seja, ela só existe dentro do bloco que foi criada, e não pode ser redeclarada dentro do mesmo bloco
let idade = 20;
// o let é mais usado e bem melhor que o var pois ele tem um escopo de bloco, ou seja, ele só existe dentro do bloco que foi criada, e não pode ser redeclarada dentro do mesmo bloco, e tambem é mais seguro pois evita problemas de redeclaração de variaveis e tambem evita problemas de hoisting, que é quando uma variavel é usada antes de ser declarada, o que pode causar erros no codigo



// 1.3 const é uma forma de declarar variaveis, mas diferente do var e do let, ela não pode ser redeclarada nem reatribuida, ou seja, ela é constante, e tambem tem um escopo de bloco, ou seja, ela só existe dentro do bloco que foi criada
const pi = 3.14;
// o const é usado para declarar variaveis que não mudam de valor, como por exemplo, o valor de pi, que é uma constante matematica, e tambem é mais seguro pois evita problemas de redeclaração de variaveis e tambem evita problemas de hoisting, que é quando uma variavel é usada antes de ser declarada, o que pode causar erros no codigo