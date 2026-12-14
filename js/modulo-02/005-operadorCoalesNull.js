// OPERADOR DE COALESCÊNCIA NULA (??)
// Operador logico que retorna o valor do lado direito caso o valor do lado esquerdo seja null ou undefined

let content = null;
console.log(content ?? "Não há conteúdo"); // Não há conteúdo - como content é null, o operador ?? retorna o valor à direita


const user = {
  name: "Thiago",
  avatar: undefined,
}

console.log(user.avatar ?? "default.jpg"); // default.jpg - como avatar é undefined, o operador ?? retorna o valor à direita 
// muito comum para quando a pessoa não define uma foto de perfil, e o sistema define uma foto padrão.

// Por que usar ?? e não ||? O || cai no valor padrão para qualquer valor falsy (0, "", false). Já o ?? respeita o 0 e o "" 
// se um produto custa 0 reais, preco ?? 10 mantém 0, enquanto preco || 10 trocaria para 10 por engano.

/*
IMPORTANTE SOBRE O OPERADOR ?? (Nullish Coalescing):
Ele só ativa o valor padrão da direita quando o lado esquerdo for exatamente
null ou undefined. Se houver qualquer outro valor — mesmo que seja NaN, false,
0 ou "" (string vazia) — o ?? NÃO entra em ação e retorna esse próprio valor.
*/


