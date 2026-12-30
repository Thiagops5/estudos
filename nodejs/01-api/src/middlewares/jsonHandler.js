export async function jsonBodyHandler(req, res) {
    const buffers = []

    // esse for vai ler os dados que estão chegando no corpo da requisição e vai armazenar em um array de buffers
    for await (const chunk of req) {
      buffers.push(chunk)
    } 

  try {

    // o Buffer.concat(buffers) vai concatenar todos os buffers em um único buffer e em seguida, connverte a string para o formato JSON
    req.body = JSON.parse(Buffer.concat(buffers).toString())


  } catch (error) {
    req.body = null
  }

// Definindo o cabeçalho da resposta para indicar que o conteúdo é do tipo JSON
  res.setHeader("Content-Type", "application/json")
}