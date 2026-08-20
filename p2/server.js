import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// Configuração necessária para ler caminhos (substitui o antigo __dirname)
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3000

app.use(express.json())

const CAMINHO_ARQUIVO = path.join(__dirname, 'produtos.json')

function lerProdutos(){
    try {
        const conteudo = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8')
        return JSON.parse(conteudo)
    } catch (erro) {
        return [] // Retorna vazio se o arquivo JSON não existir ainda
    }
}

function salvarProdutos(produtos){
    fs.writeFileSync(CAMINHO_ARQUIVO, JSON.stringify(produtos, null, 2))
}

function buscarProdutoPorId(id) {
    const produtos = lerProdutos()
    // Convertido o 'id' para Number antes da comparação
    return produtos.find(produto => produto.id === Number(id))
}

// ROTAS DA API
app.get('/api/produtos/:id', (req, res) => {
    try {
        const produto = buscarProdutoPorId(req.params.id)
        if (!produto) {
            return res.status(404).json({ mensagem: "Produto não encontrado" })
        }
        res.status(200).json(produto)
    } catch (erro) {
        res.status(500).json({ mensagem: "Erro ao ler o servidor" })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})