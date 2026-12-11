import { Router } from 'express'

export function safeRouter() {
  const router = Router()
  for (const method of ['get', 'post', 'put', 'delete']) {
    const original = router[method].bind(router)
    router[method] = (path, ...handlers) => original(path, ...handlers.map((handler) => {
      if (typeof handler !== 'function' || handler.length >= 4) return handler
      return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next)
    }))
  }
  return router
}
