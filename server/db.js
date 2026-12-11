import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import mysql from 'mysql2/promise'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const storePath = path.join(__dirname, 'data', 'store.json')
const schemaPath = path.join(__dirname, 'schema.sql')

let pool = null
let mode = 'json'
let writeQueue = Promise.resolve()

function useMysql() {
  return Boolean(process.env.MYSQL_HOST)
}

async function readStore() {
  const raw = await fs.readFile(storePath, 'utf8')
  return JSON.parse(raw)
}

function updateStore(mutator) {
  writeQueue = writeQueue.then(async () => {
    const data = await readStore()
    const result = await mutator(data)
    await fs.writeFile(storePath, JSON.stringify(data, null, 2))
    return result
  })
  return writeQueue
}

function mapOrder(order) {
  return {
    id: order.id,
    userId: order.userId ?? null,
    customer: order.customer,
    items: order.items,
    subtotal: order.subtotal,
    delivery: order.delivery,
    total: order.total,
    paymentMethod: order.paymentMethod,
    estimatedDelivery: order.estimatedDelivery,
    createdAt: order.createdAt,
  }
}

async function initMysql() {
  pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'velora',
    waitForConnections: true,
    connectionLimit: 10,
  })
  const schema = await fs.readFile(schemaPath, 'utf8')
  const statements = schema
    .split(';')
    .map((statement) => statement.trim())
    .filter(Boolean)
  for (const statement of statements) {
    await pool.query(statement)
  }
  mode = 'mysql'
}

export async function initDb() {
  if (!useMysql()) {
    mode = 'json'
    console.log('VELORA store: JSON file (set MYSQL_HOST to use MySQL)')
    return
  }
  try {
    await initMysql()
    console.log('VELORA store: MySQL')
  } catch (error) {
    mode = 'json'
    pool = null
    console.warn(`MySQL unavailable (${error.message}). Using JSON store.`)
  }
}

export function dbMode() {
  return mode
}

export async function findUserByEmail(email) {
  if (mode === 'mysql') {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email])
    const row = rows[0]
    if (!row) return null
    return { id: row.id, name: row.name, email: row.email, passwordHash: row.password_hash, createdAt: row.created_at }
  }
  const data = await readStore()
  return data.users.find((user) => user.email === email) || null
}

export async function createUser({ name, email, passwordHash }) {
  if (mode === 'mysql') {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      [name, email, passwordHash],
    )
    return { id: result.insertId, name, email }
  }
  return updateStore((data) => {
    const user = { id: data.seq++, name, email, passwordHash, createdAt: new Date().toISOString() }
    data.users.push(user)
    return { id: user.id, name, email }
  })
}

function parseCustomer(value) {
  if (!value) return null
  return typeof value === 'string' ? JSON.parse(value) : value
}

async function hydrateMysqlOrders(rows) {
  if (!rows.length) return []
  const ids = rows.map((row) => row.id)
  const [items] = await pool.query(
    `SELECT * FROM order_items WHERE order_id IN (${ids.map(() => '?').join(',')})`,
    ids,
  )
  return rows.map((row) => ({
    id: row.id,
    userId: row.user_id,
    customer: parseCustomer(row.customer_json),
    subtotal: row.subtotal,
    delivery: row.delivery,
    total: row.total,
    paymentMethod: row.payment_method,
    estimatedDelivery: row.estimated_delivery,
    createdAt: row.created_at,
    items: items
      .filter((item) => item.order_id === row.id)
      .map((item) => ({
        productId: item.product_id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        image: item.image,
      })),
  }))
}

export async function createOrder(order) {
  const saved = { ...order, createdAt: new Date().toISOString() }
  if (mode === 'mysql') {
    const connection = await pool.getConnection()
    try {
      await connection.beginTransaction()
      await connection.query(
        `INSERT INTO orders (id, user_id, customer_json, subtotal, delivery, total, payment_method, estimated_delivery)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          saved.id,
          saved.userId,
          JSON.stringify(saved.customer),
          saved.subtotal,
          saved.delivery,
          saved.total,
          saved.paymentMethod,
          saved.estimatedDelivery,
        ],
      )
      for (const item of saved.items) {
        await connection.query(
          `INSERT INTO order_items (order_id, product_id, name, price, quantity, size, color, image)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [saved.id, item.productId, item.name, item.price, item.quantity, item.size, item.color, item.image],
        )
      }
      await connection.commit()
    } catch (error) {
      await connection.rollback()
      throw error
    } finally {
      connection.release()
    }
    return saved
  }
  return updateStore((data) => {
    data.orders.unshift(saved)
    return saved
  })
}

export async function getOrdersByUser(userId) {
  if (mode === 'mysql') {
    const [rows] = await pool.query('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [userId])
    return hydrateMysqlOrders(rows)
  }
  const data = await readStore()
  return data.orders.filter((order) => order.userId === userId).map(mapOrder)
}

export async function getOrder(id) {
  if (mode === 'mysql') {
    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [id])
    const [order] = await hydrateMysqlOrders(rows)
    return order || null
  }
  const data = await readStore()
  const order = data.orders.find((item) => item.id === id)
  return order ? mapOrder(order) : null
}

export async function createMessage({ name, email, subject, message }) {
  const entry = { name, email, subject, message, createdAt: new Date().toISOString() }
  if (mode === 'mysql') {
    const [result] = await pool.query(
      'INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
      [name, email, subject, message],
    )
    return { id: result.insertId, ...entry }
  }
  return updateStore((data) => {
    const saved = { id: data.seq++, ...entry }
    data.messages.push(saved)
    return saved
  })
}
