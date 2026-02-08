using Microsoft.EntityFrameworkCore;
using ProdutosAPI.Data;
using ProdutosAPI.Models;

namespace ProdutosAPI.Services;

// Service atualizado para usar banco de dados
public class ProdutoService
{
    private readonly AppDbContext _context;

    // Recebe o DbContext via injeção de dependência
    public ProdutoService(AppDbContext context)
    {
        _context = context;
    }

    // Buscar TODOS os produtos do banco
    public async Task<List<Produto>> GetAllAsync()
    {
        return await _context.Produtos.ToListAsync();
    }

    // Buscar produto por ID
    public async Task<Produto?> GetByIdAsync(int id)
    {
        return await _context.Produtos.FindAsync(id);
    }

    // Criar novo produto
    public async Task<Produto> CreateAsync(Produto produto)
    {
        // Adicionar ao contexto (não salva ainda)
        _context.Produtos.Add(produto);
        
        // Salvar no banco de dados
        await _context.SaveChangesAsync();
        
        return produto;
    }

    // Atualizar produto existente
    public async Task<Produto?> UpdateAsync(int id, Produto produto)
    {
        var produtoExistente = await GetByIdAsync(id);
        
        if (produtoExistente == null)
            return null;  // Produto não encontrado
        
        // Atualizar propriedades
        produtoExistente.Nome = produto.Nome;
        produtoExistente.Preco = produto.Preco;
        produtoExistente.Estoque = produto.Estoque;
        
        // Marcar como modificado
        _context.Produtos.Update(produtoExistente);
        
        // Salvar no banco
        await _context.SaveChangesAsync();
        
        return produtoExistente;
    }

    // Excluir produto
    public async Task<bool> DeleteAsync(int id)
    {
        var produto = await GetByIdAsync(id);
        
        if (produto == null)
            return false;  // Produto não encontrado
        
        // Remover do contexto
        _context.Produtos.Remove(produto);
        
        // Salvar no banco
        await _context.SaveChangesAsync();
        
        return true;
    }
}
