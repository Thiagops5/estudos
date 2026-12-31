/*
  mutio comum em convenções usar as seguintes nomenclatura nas rotas do controller:
  * CREATE - criar
  * INDEX - listar
  * UPDATE - atualizar
  * REMOVE - remover
  * SHOW - para exibir um unico registro
*/
export function index({req,res, database}) {
  const { status } = req.query

  const filters = status ? {status} : null

  const tickets = database.select("tickets", filters)


  return res.end(JSON.stringify(tickets))
}