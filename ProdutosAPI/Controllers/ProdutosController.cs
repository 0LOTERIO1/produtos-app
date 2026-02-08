using Microsoft.AspNetCore.Mvc;
using ProdutosAPI.Models;
using ProdutosAPI.Services;

namespace ProdutosAPI.Controllers;

// PASSO 2: Criar o Controller
// O Controller é responsável por receber requisições HTTP e retornar respostas

[ApiController]  // Marca esta classe como um Controller de API
[Route("api/[controller]")]  // Define a rota base: /api/produtos
public class ProdutosController : ControllerBase
{
    private readonly ProdutoService _service;

    // Construtor: recebe o serviço via injeção de dependência
    public ProdutosController(ProdutoService service)
    {
        _service = service;
    }

    // GET /api/produtos
    // Busca TODOS os produtos
    [HttpGet]
    public async Task<ActionResult<List<Produto>>> GetAll()
    {
        var produtos = await _service.GetAllAsync();
        return Ok(produtos);  // Retorna 200 OK com a lista
    }

    // GET /api/produtos/{id}
    // Busca UM produto pelo ID
    [HttpGet("{id}")]
    public async Task<ActionResult<Produto>> GetById(int id)
    {
        var produto = await _service.GetByIdAsync(id);
        
        if (produto == null)
            return NotFound($"Produto com ID {id} não encontrado");  // 404
        
        return Ok(produto);  // 200 OK
    }

    // POST /api/produtos
    // Cria um NOVO produto
    [HttpPost]
    public async Task<ActionResult<Produto>> Create([FromBody] Produto produto)
    {
        // Validação básica
        if (string.IsNullOrEmpty(produto.Nome))
            return BadRequest("Nome é obrigatório");  // 400
        
        var novoProduto = await _service.CreateAsync(produto);
        return CreatedAtAction(nameof(GetById), new { id = novoProduto.Id }, novoProduto);  // 201 Created
    }

    // PUT /api/produtos/{id}
    // Atualiza um produto EXISTENTE
    [HttpPut("{id}")]
    public async Task<ActionResult<Produto>> Update(int id, [FromBody] Produto produto)
    {
        var atualizado = await _service.UpdateAsync(id, produto);
        
        if (atualizado == null)
            return NotFound($"Produto com ID {id} não encontrado");  // 404
        
        return Ok(atualizado);  // 200 OK
    }

    // DELETE /api/produtos/{id}
    // Exclui um produto
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var sucesso = await _service.DeleteAsync(id);
        
        if (!sucesso)
            return NotFound($"Produto com ID {id} não encontrado");  // 404
        
        return NoContent();  // 204 No Content (sucesso, sem retorno)
    }
}

