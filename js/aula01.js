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