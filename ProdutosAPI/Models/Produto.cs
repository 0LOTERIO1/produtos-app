namespace ProdutosAPI.Models;

// PASSO 1: Criar o Model (Entidade)
// Representa um produto no sistema
public class Produto
{
    public int Id { get; set; }           // ID único do produto
    public string Nome { get; set; } = string.Empty;  // Nome do produto
    public decimal Preco { get; set; }    // Preço do produto
    public int Estoque { get; set; }      // Quantidade em estoque
}

