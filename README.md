# 🛍️ Sistema de Gestão de Produtos

Sistema completo de gestão de produtos desenvolvido com **.NET Core 8** (Backend) e **Angular 17** (Frontend), seguindo boas práticas de desenvolvimento e arquitetura moderna.

## 📋 Índice

- [Tecnologias](#-tecnologias)
- [Arquitetura](#-arquitetura)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Funcionalidades](#-funcionalidades)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Execução](#-instalação-e-execução)
- [Endpoints da API](#-endpoints-da-api)
- [Conceitos Aplicados](#-conceitos-aplicados)
- [Integração com Banco de Dados](#-integração-com-banco-de-dados)

## 🛠️ Tecnologias

### Backend
- **.NET Core 8.0** - Framework principal
- **C#** - Linguagem de programação
- **ASP.NET Core Web API** - Framework para criação de APIs REST
- **Entity Framework Core** - ORM para acesso a banco de dados
- **Swagger/OpenAPI** - Documentação automática da API
- **CORS** - Cross-Origin Resource Sharing configurado

### Frontend
- **Angular 17** - Framework frontend
- **TypeScript** - Linguagem de programação
- **RxJS** - Programação reativa
- **Angular Forms (Reactive Forms)** - Formulários reativos
- **Angular Router** - Roteamento
- **HttpClient** - Comunicação com API

### Ferramentas de Desenvolvimento
- **Visual Studio / VS Code** - IDE
- **.NET CLI** - Ferramentas de linha de comando
- **Angular CLI** - Ferramentas do Angular
- **npm** - Gerenciador de pacotes Node.js
- **Git** - Controle de versão

## 🏗️ Arquitetura

### Backend - Padrão MVC (Model-View-Controller)

```
Cliente (Angular) 
    ↓ HTTP Request
Controller (ProdutosController)
    ↓ Chama
Service (ProdutoService)
    ↓ Processa
Model (Produto)
    ↓ Retorna
Controller → HTTP Response → Cliente
```

### Frontend - Arquitetura Component-Based

```
AppComponent (Root)
    ↓
AppRoutingModule
    ↓
ProdutoListComponent / ProdutoFormComponent
    ↓
ProdutoService (HttpClient)
    ↓
API REST
```

## 📁 Estrutura do Projeto

```
Projeto/
├── ProdutosAPI/                    # Backend .NET Core
│   ├── Controllers/
│   │   └── ProdutosController.cs  # Endpoints HTTP
│   ├── Data/
│   │   └── AppDbContext.cs         # Contexto do banco de dados
│   ├── Models/
│   │   └── Produto.cs              # Entidade de dados
│   ├── Services/
│   │   └── ProdutoService.cs      # Lógica de negócio
│   ├── Program.cs                  # Configuração da aplicação
│   ├── appsettings.json            # Configurações (connection string)
│   └── Properties/
│       └── launchSettings.json     # Configurações de execução
│
└── produtos-frontend/              # Frontend Angular
    └── src/
        ├── app/
        │   ├── produtos/
        │   │   ├── produto-list/    # Componente de listagem
        │   │   └── produto-form/   # Componente de formulário
        │   ├── core/
        │   │   └── services/
        │   │       └── produto.service.ts  # Serviço HTTP
        │   ├── app.component.ts    # Componente raiz
        │   ├── app.module.ts       # Módulo principal
        │   └── app-routing.module.ts  # Rotas
        ├── index.html
        └── styles.css
```

## ✨ Funcionalidades

### Backend (API)
- ✅ **CRUD Completo** - Criar, Ler, Atualizar e Excluir produtos
- ✅ **REST API** - Endpoints seguindo padrão REST
- ✅ **Banco de Dados** - Entity Framework Core com SQLite/SQL Server
- ✅ **Validação de Dados** - Validação de entrada
- ✅ **Swagger** - Documentação interativa da API
- ✅ **CORS** - Configurado para permitir requisições do frontend
- ✅ **Injeção de Dependência** - Padrão DI implementado
- ✅ **Migrations Automáticas** - Banco criado automaticamente

### Frontend (Angular)
- ✅ **Listagem de Produtos** - Visualização em cards
- ✅ **Criação de Produtos** - Formulário com validação
- ✅ **Edição de Produtos** - Atualização de dados
- ✅ **Exclusão de Produtos** - Com confirmação
- ✅ **Feedback Visual** - Mensagens de sucesso/erro
- ✅ **Indicadores de Estoque** - Cores por nível (alto/médio/baixo)
- ✅ **Interface Responsiva** - Design moderno e adaptável

## 📋 Pré-requisitos

### Backend
- [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- Windows, Linux ou macOS

### Frontend
- [Node.js 18+](https://nodejs.org/)
- [Angular CLI 17+](https://angular.io/cli)
  ```bash
  npm install -g @angular/cli@17
  ```

## 🚀 Instalação e Execução

### 1. Backend (API)

```powershell
# Navegar para a pasta da API
cd ProdutosAPI

# Restaurar dependências (primeira vez)
dotnet restore

# Executar a API
dotnet run
```

A API estará disponível em:
- **HTTP:** http://localhost:5000
- **Swagger:** http://localhost:5000/swagger
- **API Base:** http://localhost:5000/api

### 2. Frontend (Angular)

```powershell
# Navegar para a pasta do frontend
cd produtos-frontend

# Habilitar execução de scripts (PowerShell)
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force

# Instalar dependências (primeira vez)
npm install

# Executar o frontend
ng serve
```

O frontend estará disponível em:
- **Aplicação:** http://localhost:4200

### 3. Parar Aplicações

```powershell
# Parar Backend
# Pressione Ctrl+C no terminal onde está rodando

# Parar Frontend
# Pressione Ctrl+C no terminal onde está rodando

# Ou parar todos os processos dotnet
Get-Process -Name "dotnet" | Stop-Process -Force
```

## 📡 Endpoints da API

### GET /api/produtos
Lista todos os produtos.

**Resposta:**
```json
[
  {
    "id": 1,
    "nome": "Notebook",
    "preco": 3500.00,
    "estoque": 10
  }
]
```

### GET /api/produtos/{id}
Busca um produto específico por ID.

**Resposta:**
```json
{
  "id": 1,
  "nome": "Notebook",
  "preco": 3500.00,
  "estoque": 10
}
```

### POST /api/produtos
Cria um novo produto.

**Request Body:**
```json
{
  "nome": "Monitor 4K",
  "preco": 1200.00,
  "estoque": 15
}
```

**Resposta:** 201 Created com o produto criado

### PUT /api/produtos/{id}
Atualiza um produto existente.

**Request Body:**
```json
{
  "nome": "Monitor 4K Atualizado",
  "preco": 1100.00,
  "estoque": 20
}
```

**Resposta:** 200 OK com o produto atualizado

### DELETE /api/produtos/{id}
Exclui um produto.

**Resposta:** 204 No Content

## 🎓 Conceitos Aplicados

### Backend

#### 1. **Injeção de Dependência (DI)**
```csharp
builder.Services.AddSingleton<ProdutoService>();
```
- O .NET cria e gerencia instâncias automaticamente
- Facilita testes e manutenção

#### 2. **Repository Pattern** (Preparado)
- Abstração do acesso a dados
- Facilita mudança de banco de dados

#### 3. **Service Layer**
- Lógica de negócio separada dos controllers
- Controllers apenas recebem/retornam HTTP

#### 4. **RESTful API**
- Endpoints seguindo convenções REST
- Métodos HTTP semânticos (GET, POST, PUT, DELETE)

### Frontend

#### 1. **Component-Based Architecture**
- Componentes reutilizáveis e independentes
- Separação de responsabilidades

#### 2. **Reactive Forms**
- Formulários reativos com validação
- Melhor controle e feedback

#### 3. **Service Pattern**
- Lógica de comunicação com API isolada
- Reutilizável em múltiplos componentes

#### 4. **Observables (RxJS)**
- Programação assíncrona reativa
- Gerenciamento de requisições HTTP

## 🔧 Configurações Importantes

### CORS (Cross-Origin Resource Sharing)

Configurado no `Program.cs`:
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

### Portas Padrão

- **Backend:** 5000 (HTTP) / 5001 (HTTPS)
- **Frontend:** 4200

Altere em `Properties/launchSettings.json` (backend) ou `angular.json` (frontend).

## 🧪 Testando a API

### Via Swagger
1. Acesse http://localhost:5000/swagger
2. Clique em qualquer endpoint
3. Clique em "Try it out"
4. Execute e veja a resposta

### Via PowerShell
```powershell
# Listar produtos
Invoke-RestMethod http://localhost:5000/api/produtos

# Criar produto
$body = @{
    nome = "Teste"
    preco = 100.00
    estoque = 5
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/produtos" -Method POST -Body $body -ContentType "application/json"
```

## 📚 Conceitos de Programação Aplicados

### SOLID
- **S**ingle Responsibility - Cada classe tem uma responsabilidade
- **O**pen/Closed - Extensível sem modificar código existente
- **L**iskov Substitution - Interfaces intercambiáveis
- **I**nterface Segregation - Interfaces específicas
- **D**ependency Inversion - Dependências apontam para abstrações

### Clean Code
- Nomes descritivos
- Funções pequenas e focadas
- Comentários apenas quando necessário
- Código autoexplicativo

### Design Patterns
- **MVC** - Model-View-Controller
- **Service Pattern** - Camada de serviços
- **Repository Pattern** - Abstração de dados
- **Dependency Injection** - Injeção de dependências

## 🗄️ Integração com Banco de Dados

### ✅ O que foi implementado

Integração completa com banco de dados usando **Entity Framework Core**.

### 📦 Pacotes Instalados

- `Microsoft.EntityFrameworkCore` - Core do EF
- `Microsoft.EntityFrameworkCore.SqlServer` - Para SQL Server
- `Microsoft.EntityFrameworkCore.Sqlite` - Para SQLite (desenvolvimento)
- `Microsoft.EntityFrameworkCore.Tools` - Ferramentas (migrations)
- `Microsoft.EntityFrameworkCore.Design` - Design-time tools

### 🏗️ Arquitetura

#### 1. **DbContext (AppDbContext.cs)**
```csharp
public class AppDbContext : DbContext
{
    public DbSet<Produto> Produtos { get; set; }
}
```

**O que faz:**
- Representa a conexão com o banco
- `DbSet<Produto>` vira a tabela "Produtos"
- Configura o modelo de dados

#### 2. **Configuração no Program.cs**
```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(connectionString));
```

**O que faz:**
- Registra o DbContext no sistema de DI
- Configura qual banco usar (SQLite ou SQL Server)

#### 3. **Service Atualizado**
```csharp
public class ProdutoService
{
    private readonly AppDbContext _context;
    
    public async Task<List<Produto>> GetAllAsync()
    {
        return await _context.Produtos.ToListAsync();
    }
}
```

**Mudanças:**
- Agora usa `_context` ao invés de lista em memória
- Métodos são `async` (assíncronos)
- Usa `SaveChangesAsync()` para salvar

### 🔄 Migrations (Criar Tabelas)

#### Criar Migration
```powershell
cd ProdutosAPI
dotnet ef migrations add InitialCreate
```

Isso cria:
- Arquivo de migration com SQL
- Script para criar tabelas

#### Aplicar Migration
```powershell
dotnet ef database update
```

**Ou a API aplica automaticamente em desenvolvimento!**

### 📊 Banco de Dados

#### SQLite (Padrão - Desenvolvimento)
- Arquivo: `produtos.db`
- Não precisa instalar nada
- Perfeito para testes
- Criado automaticamente na primeira execução

#### SQL Server (Produção)
Altere `appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=ProdutosDB;User Id=sa;Password=SuaSenha;TrustServerCertificate=True;"
  }
}
```

### 🔍 Como Funciona

#### Fluxo de Criação de Produto:

```
1. Cliente faz POST /api/produtos
   ↓
2. Controller recebe e chama Service.CreateAsync()
   ↓
3. Service adiciona ao DbContext
   _context.Produtos.Add(produto)
   ↓
4. Service salva no banco
   await _context.SaveChangesAsync()
   ↓
5. EF Core gera SQL INSERT
   INSERT INTO Produtos (Nome, Preco, Estoque) VALUES (...)
   ↓
6. Banco executa e retorna ID
   ↓
7. Controller retorna produto criado
```

### 📝 Comandos Úteis

#### Ver SQL gerado
```powershell
dotnet ef migrations script
```

#### Remover última migration
```powershell
dotnet ef migrations remove
```

#### Ver status das migrations
```powershell
dotnet ef migrations list
```

### 🎯 Vantagens

✅ **Persistência** - Dados não se perdem ao reiniciar  
✅ **Performance** - Índices e otimizações  
✅ **Segurança** - Validações e constraints  
✅ **Escalabilidade** - Suporta milhões de registros  
✅ **Queries Complexas** - LINQ para consultas avançadas  

### 🚀 Como Usar

1. **Parar API atual** (se estiver rodando):
```powershell
Get-Process -Name "dotnet" | Stop-Process -Force
```

2. **Executar API**:
```powershell
cd ProdutosAPI
dotnet run
```

O banco será criado automaticamente na primeira execução!

## 🐛 Troubleshooting

### Erro: "ERR_CONNECTION_REFUSED"
- Verifique se a API está rodando
- Confirme a porta (5000)

### Erro: "CORS policy"
- Verifique se CORS está configurado no `Program.cs`
- Reinicie a API após alterar CORS

### Erro: "ng não é reconhecido"
- Instale Angular CLI: `npm install -g @angular/cli@17`
- Ou use: `npx ng serve`

### Erro: "npm não pode ser carregado"
- Execute: `Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force`

### Erro: "dotnet-ef não encontrado"
- Instale: `dotnet tool install --global dotnet-ef`
- Reinicie o terminal após instalar

## 📝 Próximos Passos (Melhorias Futuras)

- [x] Conectar banco de dados (SQL Server/SQLite) ✅
- [ ] Implementar autenticação JWT
- [ ] Adicionar testes unitários
- [ ] Implementar paginação
- [ ] Adicionar busca/filtros
- [ ] Upload de imagens
- [ ] Validações mais robustas
- [ ] Tratamento de erros global
- [ ] Logging estruturado

## 📄 Licença

Este projeto é um exemplo educacional.

## 👨‍💻 Autor

Projeto desenvolvido como exemplo de API REST com .NET Core e Angular.

---

**Desenvolvido usando .NET Core e Angular**
