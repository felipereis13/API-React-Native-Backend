// src/server.ts
import express, { Request, Response } from "express"
import cors from "cors"
import { v4 as uuidv4 } from "uuid"

const app = express()
app.use(express.json())
app.use(cors())

interface Produto {
  id: string
  nome: string
  preco: number
}

let produtos: Produto[] = [
  { id: uuidv4(), nome: "Teclado Mecânico", preco: 150.0 },
  { id: uuidv4(), nome: "Mouse Gamer RGB", preco: 89.9 },
  { id: uuidv4(), nome: "Monitor LED 24pol", preco: 759.0 },
  { id: uuidv4(), nome: "Headset Wireless", preco: 220.5 },
  { id: uuidv4(), nome: "Webcam Full HD", preco: 180.0 },
  { id: uuidv4(), nome: "Cadeira Ergonômica", preco: 850.0 },
  { id: uuidv4(), nome: "Suporte para Notebook", preco: 45.0 },
  { id: uuidv4(), nome: "Mousepad Grande", preco: 30.0 },
]


// GET
app.get("/produtos", (req: Request, res: Response) => {
  return res.json(produtos)
})

// POST
app.post("/produtos", (req: Request, res: Response) => {
  const { nome, preco } = req.body

  // Validação simples
  if (!nome || !preco) {
    return res.status(400).json({ error: "Nome e preço são obrigatórios" })
  }

  const novo: Produto = { id: uuidv4(), nome, preco: Number(preco) }
  produtos.push(novo)
  return res.status(201).json(novo)
})

// PUT 
app.put("/produtos/:id", (req: Request, res: Response) => {
  const { id } = req.params
  const { nome, preco } = req.body

  const index = produtos.findIndex((p) => p.id === id)
  if (index < 0)
    return res.status(404).json({ error: "Produto não encontrado" })

  produtos[index] = { ...produtos[index], nome, preco: Number(preco) }
  return res.json(produtos[index])
})

// DELETE
app.delete("/produtos/:id", (req: Request, res: Response) => {
  const { id } = req.params
  const index = produtos.findIndex((p) => p.id === id)

  if (index < 0)
    return res.status(404).json({ error: "Produto não encontrado" })

  produtos.splice(index, 1)
  return res.status(204).send()
})

app.listen(3333, () => {
  console.log("Rodou!")
})
