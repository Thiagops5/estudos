// o js é uma linguagem dinamica com dados dinamicos, significando que voce não precisa declarar o tipo do valor como C/C++ ou JAVA que em c++ por exemplo voce precisa fazer da seguinte forma
// int idade = 20; // declarando a variavel idade do tipo inteiro


// tipos de dados são: String(texto), number(numero), boolean(true or false), null(nudo ou em branco), undefined(indefinido ou não sabe o valor)
 let nome = "joao"; // string, que é definida pelas aspas
 let idade = 20; // number, que seria o int no c++
 let altura = 1.75; // number, que seria o double no c++ e se usa . e não , para separar os decimais
 let estudante = true; // boolean
 let email = null; // null
 let telefone = undefined; // undefined
 let isadmin // undefined

// quando quiser saber o tipo de dado use o typeof, que é uma função que retorna o tipo de dado da variavel
 console.log(typeof idade);



// aspas duplas ou simples? 
// visto que tanto aspas simples e dupas declaram uma string, qual usar?
// a resposta é simples, use aspas simples para strings que não precisam de aspas dentro dela, e use aspas duplas para strings que precisam de aspas dentro dela, exemplo:
 let frase1 = 'O "JavaScript" é uma linguagem de programação.';
 let frase2 = "O 'JavaScript' é uma linguagem de programação.";
 console.log(frase1);
 console.log(frase2);
 // ou voce pode usar o acento grave(`) para declarar uma string, que é chamado de template string, e ele permite que voce use variaveis dentro da string, exemplo:
 let nomeCompleto = "João da Silva";
 let idadeUsuario = 30;
 let frase3 = `O ${nomeCompleto} tem ${idadeUsuario} anos.`;
 console.log(frase3);
 // o bom tambem é que voce pode quebrar a linha dentro da string, sem precisar usar o \n






/*
Curiosidade:
Aprendendo tipos de dados do JavaScript, eu pensei o seguinte:

DÚVIDA:
O JavaScript é uma linguagem de tipagem dinâmica — você só declara a variável,
atribui o valor e ele já entende se é booleano, inteiro, decimal, string, etc.
No NestJS com Sequelize e PostgreSQL, existe algum ORM ou forma de declarar os
campos sem precisar ficar informando o tipo de dado, assim como no JavaScript?

RESPOSTA:
Com PostgreSQL (e qualquer banco SQL), não dá para fugir totalmente dos tipos,
porque essa exigência vem do próprio banco de dados, não do JavaScript nem do ORM:

1. PostgreSQL é estaticamente tipado: ele precisa saber o tipo exato de cada coluna
   (INTEGER, VARCHAR, BOOLEAN, etc.) para armazenar dados, criar índices e garantir
   integridade.
2. O Sequelize apenas traduz o model para comandos SQL (por isso pede os DataTypes).
3. O NestJS usa TypeScript, que adiciona tipagem estática ao JS para evitar bugs.

Alternativas mais dinâmicas:
- Banco NoSQL (ex: MongoDB): sem esquema fixo (schemaless), aceita objetos JSON
  livres como no JavaScript.
- Coluna JSONB no PostgreSQL: permite guardar um objeto JS dinâmico dentro de uma
  coluna (DataTypes.JSONB) sem tipar cada propriedade interna.
- Menos repetição no NestJS: com sequelize-typescript ou TypeORM, o ORM pode inferir
  tipos simples direto do TypeScript (ex: @Column() idade: number;).
*/