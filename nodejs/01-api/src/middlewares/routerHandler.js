import { routes } from "../routes.js"

export function routerHandler(req, res) {
  const route = routes.find((route) => {
    return route.method === req.method && route.path.test(req.url)
  })


  if (route) {
    const routeParams = req.url.match(route.path)
    // pegando os parâmetros da rota e armazenando em um objeto chamado params
    const {...params} = routeParams.groups ?? {}

    req.params = params

    console.log(params)
    return route.controller(req, res)
  }


  return res.writeHead(404).end("Rota não encontrada!")
}