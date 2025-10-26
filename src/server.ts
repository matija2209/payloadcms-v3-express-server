import express from 'express'
import payload, { getPayload } from 'payload'
import payloadConfig from './payloadConfig'

// server.ts - Payload v3 with Custom Express Server
import next from 'next'


const app = express()
const PORT = parseInt(process.env.PORT || '3000', 10)
const dev = process.env.NODE_ENV !== 'production'

// Initialize Next.js
const nextApp = next({ dev })
const nextHandler = nextApp.getRequestHandler()

const start = async () => {
  // Prepare Next.js first
  await nextApp.prepare()

  // Initialize Payload (v3 - just get the instance)
  const payload = await getPayload({ config:payloadConfig })

  // Your custom Express routes
  app.get('/ping', (req, res) => {
    res.json({ message: 'pong' })
  })

  // IMPORTANT: Let Next.js handle ALL other routes
  // This includes Payload's admin panel and API routes
  app.use((req, res) => {
    return nextHandler(req, res)
  })
  
  

  app.listen(PORT, () => {
    console.log(`> Server listening on http://localhost:${PORT}`)
    console.log(`> Payload Admin: http://localhost:${PORT}/admin`)
    console.log(`> Payload API: http://localhost:${PORT}/api`)
  })
}

start().catch((err) => {
  console.error('Error starting server:', err)
  process.exit(1)
})