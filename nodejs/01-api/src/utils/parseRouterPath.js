export function parseRouterPath(path) {
  const routeParamsRegex = /:([a-zA-Z]+)/g

  const params = path.replace(routeParamsRegex, "(?<$1>[a-zA-Z0-9-_]+)")
  const pathRegex = new RegExp(`^${params}(?<query>\\?(.*))?$`)

  return pathRegex
}