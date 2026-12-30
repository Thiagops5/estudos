import { parseRouterPath } from "./utils/parseRouterPath.js"


export const routes = [
  {
    method: "GET",
    path: "/products",
    controller: (req, res) => {
      return res.end("Lista de produtos")
    },
  },
    {
    method: "POST",
    path: "/products",
    controller: (req, res) => {
    return res.writeHead(201).end(JSON.stringify(req.body))
    },
  },
      {
    method: "DELETE",
    path: "/products/:id",
    controller: (req, res) => {
      // retornando o ID do produto que foi deletado
    return res.end("Produto deletado com ID: " + req.params.id)
    },
  }
].map((route) => ({
  ...route,
  path: parseRouterPath(route.path)
}))

