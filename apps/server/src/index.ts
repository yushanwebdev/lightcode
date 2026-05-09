import { Hono } from 'hono'
import { logger } from 'hono/logger'

const app = new Hono()

app.use(logger())

app.get('/', (c) => c.json({ name: 'lightcode', status: 'ok' }))

app.get('/health', (c) => c.json({ status: 'ok', uptime: process.uptime() }))

const port = Number(process.env.PORT ?? 3000)

export default {
  port,
  fetch: app.fetch,
}
