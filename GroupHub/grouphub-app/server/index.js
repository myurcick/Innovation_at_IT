import { randomUUID } from 'node:crypto'
import { createServer } from 'node:http'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createSeed } from '../src/data/mockData.js'

const PORT = Number(process.env.PORT || 3001)
const HOST = process.env.HOST || '127.0.0.1'
const DATA_FILE = process.env.GROUPHUB_DATA_FILE
  ? resolve(process.env.GROUPHUB_DATA_FILE)
  : fileURLToPath(new URL('./data.json', import.meta.url))
const COLLECTIONS = new Set(['schedule', 'deadlines', 'resources'])
const MAX_BODY_BYTES = 64 * 1024
const TYPES = new Set(['Лекція', 'Практика', 'Лабораторна'])
const CATEGORIES = new Set(['templates', 'literature'])

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function requiredString(body, field) {
  if (typeof body[field] !== 'string' || !body[field].trim()) {
    throw new HttpError(400, `${field} is required`)
  }
  return body[field].trim()
}

function optionalString(body, field) {
  const value = body[field] ?? ''
  if (typeof value !== 'string') throw new HttpError(400, `${field} must be a string`)
  return value.trim()
}

function validateUrl(value, field, allowPlaceholder = false) {
  if (!value || (allowPlaceholder && value === '#')) return
  try {
    const url = new URL(value)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error()
  } catch {
    throw new HttpError(400, `${field} must be an HTTP or HTTPS URL`)
  }
}

function validateItem(collection, body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Request body must be a JSON object')
  }

  if (collection === 'schedule') {
    const subject = requiredString(body, 'subject')
    const type = requiredString(body, 'type')
    const date = requiredString(body, 'date')
    const start = requiredString(body, 'start')
    const end = requiredString(body, 'end')
    if (!TYPES.has(type)) throw new HttpError(400, 'type is invalid')
    if (!validDate(date)) throw new HttpError(400, 'date must be a valid YYYY-MM-DD date')
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(start) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(end) || end <= start) {
      throw new HttpError(400, 'start and end must be valid times and end must be later than start')
    }
    const link = optionalString(body, 'link')
    validateUrl(link, 'link')
    return {
      subject,
      type,
      date,
      start,
      end,
      teacher: optionalString(body, 'teacher'),
      link,
    }
  }

  if (collection === 'deadlines') {
    const title = requiredString(body, 'title')
    const subject = requiredString(body, 'subject')
    const due = requiredString(body, 'due')
    if (!validDate(due)) throw new HttpError(400, 'due must be a valid YYYY-MM-DD date')
    return { title, subject, due }
  }

  const category = requiredString(body, 'category')
  const title = requiredString(body, 'title')
  const format = requiredString(body, 'format')
  const url = optionalString(body, 'url')
  if (!CATEGORIES.has(category)) throw new HttpError(400, 'category is invalid')
  validateUrl(url, 'url', true)
  return { category, title, format, url }
}

async function readJsonBody(request) {
  return new Promise((resolveBody, rejectBody) => {
    let body = ''
    let size = 0
    let rejected = false
    request.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        rejected = true
        rejectBody(new HttpError(413, 'Request body is too large'))
        request.resume()
        return
      }
      if (!rejected) body += chunk
    })
    request.on('end', () => {
      if (rejected) return
      if (!body) {
        rejectBody(new HttpError(400, 'Request body is required'))
        return
      }
      try {
        resolveBody(JSON.parse(body))
      } catch {
        rejectBody(new HttpError(400, 'Request body must contain valid JSON'))
      }
    })
    request.on('error', rejectBody)
  })
}

let data
let writeQueue = Promise.resolve()

async function persist(nextData) {
  const temporaryFile = `${DATA_FILE}.${process.pid}.${randomUUID()}.tmp`
  await writeFile(temporaryFile, `${JSON.stringify(nextData, null, 2)}\n`, 'utf8')
  await rename(temporaryFile, DATA_FILE)
}

function mutateData(mutator) {
  const operation = writeQueue.then(async () => {
    const { nextData, result } = mutator(data)
    await persist(nextData)
    data = nextData
    return result
  })
  writeQueue = operation.catch(() => {})
  return operation
}

async function sendJson(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(payload))
}

async function handleRequest(request, response) {
  let url
  try {
    url = new URL(request.url, `http://${request.headers.host || HOST}`)
  } catch {
    throw new HttpError(400, 'Invalid request URL')
  }
  const parts = url.pathname.split('/').filter(Boolean)

  if (request.method === 'GET' && url.pathname === '/api/health') {
    return sendJson(response, 200, { status: 'ok' })
  }
  if (request.method === 'GET' && url.pathname === '/api/group-data') {
    await writeQueue
    return sendJson(response, 200, data)
  }
  if (parts[0] !== 'api' || parts[1] !== 'group-data' || !COLLECTIONS.has(parts[2])) {
    throw new HttpError(404, 'Route not found')
  }

  const collection = parts[2]
  if (request.method === 'POST' && parts.length === 3) {
    const itemData = validateItem(collection, await readJsonBody(request))
    const item = await mutateData((current) => {
      const created = { ...itemData, id: randomUUID() }
      return {
        nextData: { ...current, [collection]: [...current[collection], created] },
        result: created,
      }
    })
    return sendJson(response, 201, { item })
  }

  if (request.method === 'DELETE' && parts.length === 4) {
    let id
    try {
      id = decodeURIComponent(parts[3])
    } catch {
      throw new HttpError(400, 'Invalid item ID')
    }
    const item = await mutateData((current) => {
      const removed = current[collection].find((entry) => entry.id === id)
      if (!removed) throw new HttpError(404, 'Item not found')
      return {
        nextData: { ...current, [collection]: current[collection].filter((entry) => entry.id !== id) },
        result: removed,
      }
    })
    return sendJson(response, 200, { item })
  }

  if (parts.length === 3 || parts.length === 4) throw new HttpError(405, 'Method not allowed')
  throw new HttpError(404, 'Route not found')
}

async function loadData() {
  await mkdir(dirname(DATA_FILE), { recursive: true })
  try {
    const stored = JSON.parse(await readFile(DATA_FILE, 'utf8'))
    if (!stored || typeof stored !== 'object' || ![...COLLECTIONS].every((key) => Array.isArray(stored[key]))) {
      throw new Error('Stored group data has an invalid shape')
    }
    return stored
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    const seed = createSeed()
    await persist(seed)
    return seed
  }
}

data = await loadData()
const server = createServer((request, response) => {
  handleRequest(request, response).catch((error) => {
    if (error.status >= 500 || !error.status) console.error(error)
    sendJson(response, error.status || 500, { error: error.status ? error.message : 'Internal server error' })
  })
})

server.listen(PORT, HOST, () => {
  console.log(`GroupHub API listening on http://${HOST}:${PORT}`)
})
