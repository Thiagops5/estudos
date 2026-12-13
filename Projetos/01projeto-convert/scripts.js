 // Cotação de moedas do dia
 const USD = 4.87
 const EUR = 5.32
 const GBP = 6.08


// obtendo os elementos do formulario
 const form = document.querySelector("form")
 const amount = document.getElementById("amount")
 const currency = document.getElementById("currency")
 const footer = document.querySelector("main footer")
 const description = document.getElementById("description")
 const result = document.getElementById("result")



// Manipulando o input amount para receber somente numeros
 amount.addEventListener("input", () => {
  

  const hasCharactersRegex = /\D+/g  //verifica caracteres do tipo texto
  amount.value = amount.value.replace(hasCharactersRegex, "") // replece pega a expressão e procura no texto por esse padrão e substitui por aquilo depois da virgula, que no caso é nada
  // nos atribuimos um novo valor a amount que quando digitar letras ele substitui por nada
 })



 // capturando o evento de submit do formulário
 form.onsubmit = (event) => {
  event.preventDefault()


  //casos de comparação de moedas que utiliza a função convertCurrency
  switch(currency.value){
    case "USD": 
      convertCurrency(amount.value, USD, "US$")
      break
    case "EUR":
      convertCurrency(amount.value, EUR, "€")
      break
    case "GBP": 
      convertCurrency(amount.value, GBP, "£")
      break
  }
 }


 // Função para converter a moeda
 function convertCurrency(amount,price, symbol){
  try{
    // exibindo a cotação da moeda
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    // calcula o total
    let total = amount * price

    // verifica se o resultado não é um numero
    if (isNaN(total)){
      return alert("Por favor, digite o valor corretamente para converter.")
    }

    // formata o valor total
    total = formatCurrencyBRL(total).replace("R$", "")
    // exibe o reultado total
    result.textContent = `${total} Reais`

    
    // Aplica a classe que exibe o footer para mostrar o resultado
    footer.classList.add("show-result")

  } catch (error) {
    console.log(error)

    // remove a classe do footer ocultando ele
    footer.classList.remove("show-result")
    alert("não foi possivel converter! tente novamente mais tarde")
  }

 }


 // formata a moreda em real Brasileiro
function formatCurrencyBRL(value){

  // converte para numero para utilizar o toLocaleString para formatar no padrão BRL(R$ 00,00).
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}

 