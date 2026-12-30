import http from "node:http"
import { jsonBodyHandler } from "./middlewares/jsonHandler.js"
import { routerHandler } from "./middlewares/routerHandler.js"

const server = http.createServer(async (req, res) => {
  await jsonBodyHandler(req, res)
  routerHandler(req, res)
  

})

server.listen(3333)