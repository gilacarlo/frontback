const movimentacoes = []

export function buscarTodas() {
    return movimentacoes
}

export function buscarPorId(id) {
    return movimentacoes.find((movimentacao) => movimentacao.id === id)
}

export function criar(movimentacao) {
    movimentacoes.push(movimentacao)
    return movimentacao
}

export function atualizar(id, dados) {
    const index = movimentacoes.findIndex((movimentacao) => movimentacao.id === id)

    if (index === -1) {
        return null
    }

    movimentacoes[index] = dados
    return movimentacoes[index]
}

export function remover(id) {
    const index = movimentacoes.findIndex((movimentacao) => movimentacao.id === id)

    if (index === -1) {
        return false
    }

    movimentacoes.splice(index, 1)
    return true
}

export default movimentacoes