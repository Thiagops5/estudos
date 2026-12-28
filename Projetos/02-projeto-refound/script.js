
// seleciona os elementos do formulario
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")


// seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const expensesQuantity = document.querySelector("aside header p span") // navegação de elementos
const expenseTotal = document.querySelector("aside header h2")

// Captura o evento de input para formatar o valor
amount.oninput = () => {
  //obtem o valor atual do input e remove os caracteres não numericos
  let value = amount.value.replace(/\D/g, "");
  

  // transforma o valor em centavos (Ex: 150/100 = 1.5 que é equivalente a R$1,50)
  value = Number(value) / 100



  // atualiza o valor do input
  amount.value = formatCurrencyBRL(value)

}

function formatCurrencyBRL(value){
  // formata no padrão BRL
  value = value.toLocaleString("pt-BR",{
    style: "currency",
    currency: "BRL"
  })

  // retorna o valor formatado
  return value
}


// captura o evento de submit do formulario para obter os valores
form.onsubmit = (event) => {
  // previne o carregamento de recarregar a pagina
  event.preventDefault()


  // Cria um objeto com os detalhes da nota despesa
  const newExpense = {
    id: new Date().getTime(), //usando o timestemp pois ele é praticamente unico
    expense: expense.value,
    category_id: category.value,
     // olha as opções da categoria e pea a selecionada
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  }


  // chama a função que ira add o item na lista
  expenseAdd(newExpense)
}

// adiciona um novo item na lista
function expenseAdd(newExpense) {
  try {
    // cria o elemento de li para add o item(li) na lista(ul).
    const expenseItem = document.createElement("li")
    expenseItem.classList.add("expense")

    // Cria o icone da categoria.
    const expenseIcon = document.createElement("img")
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", newExpense.category_name)


    // Cria a info da despesa
    const expenseInfo = document.createElement("div")
    expenseInfo.classList.add("expense-info")

    // Cria o nome da despesa
    const expenseName = document.createElement("strong")
    expenseName.textContent = newExpense.expense
    

    // cria a categoria da despesa
    const expenseCategory = document.createElement("span")
    expenseCategory.textContent = newExpense.category_name


    // adiciona name e category em expense info
    expenseInfo.append(expenseName, expenseCategory)


    // cria o valor da despesa
    const expenseAmount = document.createElement("span")
    expenseAmount.classList.add("expense-amount")
    // dentro da <span> cria e esses elementos, utlizada pois precisa formatar o small
    expenseAmount.innerHTML= `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`



    // Cria o icone da de remover.
    const removeIcon = document.createElement("img")
    removeIcon.classList.add("remove-icon")
    removeIcon.setAttribute("src", `img/remove.svg`)
    removeIcon.setAttribute("alt", "remover")






    // adiciona as informações no item
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)

    // adiciona o item na lista
    expenseList.append(expenseItem)


    // limpa o formulario para add um novo item
    formClear()

    // atualiza os totais
    updateTotals()



  } catch (error) {
    alert("Não foi possível atualizar a lista de despesas")
    console.log(error)
  }
}

// atualiza os totais.
function updateTotals(){
  try {
    // recupera todos os itens(li) da lista (ul)
    const items = expenseList.children
    
    // atualiza a quantidade de itens da lista.
    expensesQuantity.textContent = `${items.length} 
    ${items.length > 1 ? "despesas" : "despesa"}`


    // variavel para incrementar o total.
    let total = 0

    // percorre cada item (li) da lista (ul)
    for (let item = 0; item < items.length; item++){
      const itemAmount = items[item]. querySelector(".expense-amount")

      // removemos caracteres não numericos e substitui a virgula pelo ponto
      let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",",".")

      // converte o valor para float(numeros com ponto)
      value =  parseFloat(value)

      // verifica se é um numero valido 
      if (isNaN(value)) {
        return alert("não foi possivel calcular o total.O valor não parece ser um numero.")
      }

      // incrementar o valor total
      total += Number(value)
    }


    // cria a span para add o  R$ formatado
    const symbolBRL = document.createElement("small")
    symbolBRL.textContent = "R$"

    // formata o valor e reomove o R$ que será exibido pela small com um estilo customizado.
    total = formatCurrencyBRL(total).toUpperCase().replace("R$", "")


    // Limpa o conteudo do elemento
    expenseTotal.innerHTML = ""

    // add o simbolo da moeda e o valor formatado.
    expenseTotal.append(symbolBRL, total)



  } catch (error) {
    console.log(error)
    alert("não foi possivel atualizar os totais.")
  }
}


// evento que captura o clique nos itens da lista
expenseList.addEventListener("click", function(event){
  try {
  // verifica se o icone clicado é o icone de remover.
  if(event.target.classList.contains("remove-icon")){
    // obtem a li pai do elemento clicado.
    const item = event.target.closest(".expense")

    // remove o item da lista
    item.remove()
  }
  //atualiza os totais
  updateTotals()
  } catch (error) {
    console.log(error)
    alert("Não foi possível remover a despesa.")
  }
})

// limpa o formulario e volta o foco para a despesa
function formClear (){
  expense.value = ""
  category.value = ""
  amount.value = ""

  expense.focus() // volta para a caixa do nome da despesa quando envia o a despesa
}