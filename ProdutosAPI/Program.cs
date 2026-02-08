using Microsoft.EntityFrameworkCore;
using ProdutosAPI.Data;
using ProdutosAPI.Services;

var builder = WebApplication.CreateBuilder(args);

// PASSO 4: Configurar Serviços
// Add services to the container.
builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ============================================
// CONFIGURAÇÃO DO BANCO DE DADOS
// ============================================

// Obter string de conexão do appsettings.json
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? "Data Source=produtos.db"; // SQLite como padrão

// Configurar Entity Framework
// Suporta SQL Server ou SQLite
if (connectionString.Contains("Server=") || connectionString.Contains("Data Source=") && !connectionString.Contains(".db"))
{
    // SQL Server
    builder.Services.AddDbContext<AppDbContext>(options =>
        options.UseSqlServer(connectionString));
}
else
{
    // SQLite (mais fácil para desenvolvimento)
    builder.Services.AddDbContext<AppDbContext>(options =>
        options.UseSqlite(connectionString));
}

// Registrar o ProdutoService como Scoped (uma instância por requisição)
// Scoped é melhor quando usa banco de dados
builder.Services.AddScoped<ProdutoService>();

// Configurar CORS para permitir requisições do Angular
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Aplicar migrations automaticamente (apenas em desenvolvimento)
if (app.Environment.IsDevelopment())
{
    using var scope = app.Services.CreateScope();
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    try
    {
        // Cria o banco de dados se não existir e aplica migrations
        dbContext.Database.Migrate();
    }
    catch (Exception ex)
    {
        Console.WriteLine($"Erro ao aplicar migrations: {ex.Message}");
    }
}

app.UseHttpsRedirection();

// Habilitar CORS (ANTES dos controllers!)
app.UseCors("AllowAngular");

// Habilitar arquivos estáticos (HTML, CSS, JS)
app.UseStaticFiles();

// Habilitar Controllers (importante!)
app.MapControllers();

app.Run();
