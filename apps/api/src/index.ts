import { otel } from '@api/modules'
import { cors } from '@elysiajs/cors'
import { swagger } from '@elysiajs/swagger'
import { Elysia } from 'elysia'

export const app = new Elysia()
  .use(swagger())
  .use(otel)
  .use(
    cors({
      origin: 'http://localhost:3000',
      credentials: true,
    }),
  )
  .get('/', () => {
    return {
      message: 'Hello World',
    }
  })
  .listen(process.env.PORT ?? 3001)

export type app = typeof app

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
)
