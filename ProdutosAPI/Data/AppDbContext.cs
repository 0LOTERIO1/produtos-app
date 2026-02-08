using Microsoft.EntityFrameworkCore;
using ProdutosAPI.Models;

namespace ProdutosAPI.Data;

// DbContext - Representa a conexão com o banco de dados
// É como uma "ponte" entre o código C# e o banco de dados
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    // DbSet representa uma tabela no banco de dados
    // Cada DbSet<T> vira uma tabela chamada "Produtos"
    public DbSet<Produto> Produtos { get; set; }

    // OnModelCreating - Configurações do modelo de dados
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configurar a entidade Produto
        modelBuilder.Entity<Produto>(entity =>
        {
            // Definir chave primária
            entity.HasKey(e => e.Id);

            // Configurar propriedades
            entity.Property(e => e.Nome)
                .IsRequired()                    // Campo obrigatório
                .HasMaxLength(200);              // Tamanho máximo

            entity.Property(e => e.Preco)
                .IsRequired()
                .HasColumnType("decimal(18,2)");    // Tipo decimal no SQL

            entity.Property(e => e.Estoque)
                .IsRequired();

            // Criar índice no nome (para buscas mais rápidas)
            entity.HasIndex(e => e.Nome);
        });
    }
}

