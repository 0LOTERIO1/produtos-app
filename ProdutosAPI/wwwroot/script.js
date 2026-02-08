// URL da API
const API_URL = 'http://localhost:5000/api/produtos';

// Carregar produtos quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    carregarProdutos();
    
    // Configurar formulário
    document.getElementById('formProduto').addEventListener('submit', adicionarProduto);
});

// Função para carregar todos os produtos
async function carregarProdutos() {
    const produtosList = document.getElementById('produtosList');
    const loading = document.getElementById('loading');
    const mensagem = document.getElementById('mensagem');
    
    loading.style.display = 'block';
    produtosList.innerHTML = '';
    mensagem.style.display = 'none';
    
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Erro ao carregar produtos');
        }
        
        const produtos = await response.json();
        
        loading.style.display = 'none';
        
        if (produtos.length === 0) {
            produtosList.innerHTML = '<div class="empty-state">Nenhum produto cadastrado ainda</div>';
            return;
        }
        
        produtosList.innerHTML = produtos.map(produto => criarCardProduto(produto)).join('');
        
    } catch (error) {
        loading.style.display = 'none';
        mostrarMensagem('Erro ao carregar produtos: ' + error.message, 'erro');
        produtosList.innerHTML = '<div class="empty-state">Erro ao carregar produtos</div>';
    }
}

// Função para criar o card de um produto
function criarCardProduto(produto) {
    const estoqueClass = produto.estoque > 20 ? 'alto' : produto.estoque > 10 ? 'medio' : 'baixo';
    
    return `
        <div class="produto-card">
            <h3>${produto.nome}</h3>
            <div class="produto-info">
                <strong>ID:</strong> ${produto.id}
            </div>
            <div class="preco">R$ ${produto.preco.toFixed(2)}</div>
            <div class="produto-info">
                <span class="estoque ${estoqueClass}">
                    Estoque: ${produto.estoque} unidades
                </span>
            </div>
            <div class="produto-actions">
                <button class="btn btn-edit" onclick="editarProduto(${produto.id})">
                    ✏️ Editar
                </button>
                <button class="btn btn-danger" onclick="excluirProduto(${produto.id})">
                    🗑️ Excluir
                </button>
            </div>
        </div>
    `;
}

// Função para adicionar novo produto
async function adicionarProduto(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const preco = parseFloat(document.getElementById('preco').value);
    const estoque = parseInt(document.getElementById('estoque').value);
    
    const produto = {
        nome: nome,
        preco: preco,
        estoque: estoque
    };
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(produto)
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Erro ao criar produto');
        }
        
        const novoProduto = await response.json();
        mostrarMensagem(`Produto "${novoProduto.nome}" adicionado com sucesso!`, 'sucesso');
        
        // Limpar formulário
        document.getElementById('formProduto').reset();
        
        // Recarregar lista
        carregarProdutos();
        
    } catch (error) {
        mostrarMensagem('Erro ao adicionar produto: ' + error.message, 'erro');
    }
}

// Função para excluir produto
async function excluirProduto(id) {
    if (!confirm('Tem certeza que deseja excluir este produto?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Erro ao excluir produto');
        }
        
        mostrarMensagem('Produto excluído com sucesso!', 'sucesso');
        carregarProdutos();
        
    } catch (error) {
        mostrarMensagem('Erro ao excluir produto: ' + error.message, 'erro');
    }
}

// Função para editar produto (simplificado - abre prompt)
async function editarProduto(id) {
    try {
        // Buscar produto atual
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error('Produto não encontrado');
        
        const produto = await response.json();
        
        // Pedir novos valores (em produção, usaria um modal)
        const novoNome = prompt('Nome do produto:', produto.nome);
        if (!novoNome) return;
        
        const novoPreco = parseFloat(prompt('Preço:', produto.preco));
        if (isNaN(novoPreco)) return;
        
        const novoEstoque = parseInt(prompt('Estoque:', produto.estoque));
        if (isNaN(novoEstoque)) return;
        
        // Atualizar
        const updateResponse = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome: novoNome,
                preco: novoPreco,
                estoque: novoEstoque
            })
        });
        
        if (!updateResponse.ok) {
            throw new Error('Erro ao atualizar produto');
        }
        
        mostrarMensagem('Produto atualizado com sucesso!', 'sucesso');
        carregarProdutos();
        
    } catch (error) {
        mostrarMensagem('Erro ao editar produto: ' + error.message, 'erro');
    }
}

// Função para mostrar mensagens
function mostrarMensagem(texto, tipo) {
    const mensagem = document.getElementById('mensagem');
    mensagem.textContent = texto;
    mensagem.className = `mensagem ${tipo}`;
    
    // Esconder após 5 segundos
    setTimeout(() => {
        mensagem.style.display = 'none';
    }, 5000);
}

