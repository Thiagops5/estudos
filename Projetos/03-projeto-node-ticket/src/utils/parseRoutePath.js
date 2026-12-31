export function parseRoutePath(path,) {
  const routeParametersRegex = /:([a-zA-z]+)/g //para tudo que tiver depois dos :

  const params = path.replaceAll(routeParametersRegex, "(?<$1>[a-z0-9-_]+)") //para tudo que estiver depois do ?, o $1 pega o primeiro grupo que é o dos :

  const pathRegex = new RegExp(`^${params}(?<query>\\?(.*))?$`)

  return pathRegex
}