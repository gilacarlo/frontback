import express from 'express'
import cors from 'cors'
import {
    atualizar,
    buscarPorId,
    buscarTodas,
    criar,
    remover
} from './repository/index.js'

const app = express()
app.use(express.json())
app.use(cors())

function validarMovimentacao(dados) {
    const { id, produto, tipo, quantidade, responsavel } = dados
    const tipoValido = tipo === 'E' || tipo === 'S'
    const quantidadeValida = Number.isInteger(Number(quantidade)) && Number(quantidade) > 0

    if (!id || !produto || !tipoValido || !quantidadeValida || !responsavel) {
        return 'Informe id, produto, tipo (E/S), quantidade positiva e responsável.'
    }

    return null
}

// C
app.post('/api/v1/movimentacao', (req, res) => {
    const dados = {
        id: String(req.body.id ?? '').trim(),
        produto: String(req.body.produto ?? '').trim(),
        tipo: String(req.body.tipo ?? '').trim().toUpperCase(),
        quantidade: Number(req.body.quantidade),
        responsavel: String(req.body.responsavel ?? '').trim()
    }
    const erro = validarMovimentacao(dados)

    if (erro) {
        return res.status(400).json({ message: erro })
    }

    if (buscarPorId(dados.id)) {
        return res.status(409).json({ message: 'Já existe uma movimentação com este ID.' })
    }

    const movimentacao = criar(dados)
    return res.status(201).json({
        message: 'Movimentação criada com sucesso.',
        movimentacao
    })
})

// R
app.get('/api/v1/movimentacoes', (req, res) => {
    res.json({ movimentacoes: buscarTodas() })
})

// R
app.get('/api/v1/movimentacao/:id', (req, res) => {
    const movimentacao = buscarPorId(String(req.params.id).trim())

    if (!movimentacao) {
        return res.status(404).json({ message: 'Movimentação não encontrada.' })
    }

    return res.json({ movimentacao })
})

// U
app.put('/api/v1/movimentacao/:id', (req, res) => {
    const id = String(req.params.id).trim()
    const dados = {
        id,
        produto: String(req.body.produto ?? '').trim(),
        tipo: String(req.body.tipo ?? '').trim().toUpperCase(),
        quantidade: Number(req.body.quantidade),
        responsavel: String(req.body.responsavel ?? '').trim()
    }
    const erro = validarMovimentacao(dados)

    if (erro) {
        return res.status(400).json({ message: erro })
    }

    const movimentacao = atualizar(id, dados)

    if (!movimentacao) {
        return res.status(404).json({ message: 'Movimentação não encontrada.' })
    }

    return res.json({
        message: 'Movimentação atualizada com sucesso.',
        movimentacao
    })
})

// D
app.delete('/api/v1/movimentacao/:id', (req, res) => {
    const removida = remover(String(req.params.id).trim())

    if (!removida) {
        return res.status(404).json({ message: 'Movimentação não encontrada.' })
    }

    return res.json({ message: 'Movimentação removida com sucesso.' })
})

export default app

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})