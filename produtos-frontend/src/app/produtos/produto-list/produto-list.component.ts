import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProdutoService, Produto } from '../../core/services/produto.service';

@Component({
  selector: 'app-produto-list',
  template: `
    <div class="card">
      <div class="header-actions">
        <h2>📦 Lista de Produtos</h2>
        <button class="btn btn-primary" (click)="novoProduto()">➕ Novo Produto</button>
      </div>

      <div *ngIf="loading" class="loading">Carregando produtos...</div>

      <div *ngIf="!loading && produtos.length === 0" class="empty-state">
        <p>📦 Nenhum produto cadastrado ainda</p>
        <button class="btn btn-primary" (click)="novoProduto()">Criar Primeiro Produto</button>
      </div>

      <div *ngIf="mensagem" [class]="'mensagem ' + mensagemTipo">
        {{ mensagem }}
      </div>

      <div class="produtos-grid" *ngIf="!loading && produtos.length > 0">
        <div class="produto-card" *ngFor="let produto of produtos">
          <h3>{{ produto.nome }}</h3>
          <div class="produto-info">
            <strong>ID:</strong> {{ produto.id }}
          </div>
          <div class="preco">R$ {{ produto.preco.toFixed(2) }}</div>
          <div class="produto-info">
            <span [class]="'estoque ' + getEstoqueClass(produto.estoque)">
              Estoque: {{ produto.estoque }} unidades
            </span>
          </div>
          <div class="produto-actions">
            <button class="btn btn-edit" (click)="editarProduto(produto.id!)">
              ✏️ Editar
            </button>
            <button class="btn btn-danger" (click)="excluirProduto(produto.id!)">
              🗑️ Excluir
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .header-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .header-actions h2 {
      color: #333;
      margin: 0;
    }

    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .btn-edit {
      background: #28a745;
      color: white;
      padding: 8px 16px;
      font-size: 14px;
      margin-right: 10px;
    }

    .btn-edit:hover {
      background: #218838;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
      padding: 8px 16px;
      font-size: 14px;
    }

    .btn-danger:hover {
      background: #c82333;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #666;
    }

    .empty-state {
      text-align: center;
      padding: 40px;
      color: #999;
    }

    .empty-state p {
      font-size: 1.2em;
      margin-bottom: 20px;
    }

    .produtos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    .produto-card {
      background: #f8f9fa;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      padding: 20px;
      transition: all 0.3s;
    }

    .produto-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
      border-color: #667eea;
    }

    .produto-card h3 {
      color: #333;
      margin-bottom: 10px;
      font-size: 1.3em;
    }

    .produto-info {
      margin-bottom: 8px;
      color: #666;
    }

    .preco {
      font-size: 1.5em;
      color: #28a745;
      font-weight: bold;
      margin: 10px 0;
    }

    .estoque {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 500;
      margin-bottom: 15px;
    }

    .estoque.alto {
      background: #d4edda;
      color: #155724;
    }

    .estoque.medio {
      background: #fff3cd;
      color: #856404;
    }

    .estoque.baixo {
      background: #f8d7da;
      color: #721c24;
    }

    .produto-actions {
      margin-top: 15px;
    }

    .mensagem {
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 20px;
    }

    .mensagem.sucesso {
      background: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }

    .mensagem.erro {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }
  `]
})
export class ProdutoListComponent implements OnInit {
  produtos: Produto[] = [];
  loading = false;
  mensagem = '';
  mensagemTipo = 'sucesso';

  constructor(
    private produtoService: ProdutoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.loading = true;
    this.produtoService.getAll().subscribe({
      next: (produtos) => {
        this.produtos = produtos;
        this.loading = false;
      },
      error: (error) => {
        this.mostrarMensagem('Erro ao carregar produtos: ' + error.message, 'erro');
        this.loading = false;
      }
    });
  }

  novoProduto(): void {
    this.router.navigate(['/produtos/novo']);
  }

  editarProduto(id: number): void {
    this.router.navigate(['/produtos/editar', id]);
  }

  excluirProduto(id: number): void {
    if (!confirm('Tem certeza que deseja excluir este produto?')) {
      return;
    }

    this.produtoService.delete(id).subscribe({
      next: () => {
        this.mostrarMensagem('Produto excluído com sucesso!', 'sucesso');
        this.carregarProdutos();
      },
      error: (error) => {
        this.mostrarMensagem('Erro ao excluir produto: ' + error.message, 'erro');
      }
    });
  }

  getEstoqueClass(estoque: number): string {
    if (estoque > 20) return 'alto';
    if (estoque > 10) return 'medio';
    return 'baixo';
  }

  mostrarMensagem(texto: string, tipo: string): void {
    this.mensagem = texto;
    this.mensagemTipo = tipo;
    setTimeout(() => {
      this.mensagem = '';
    }, 5000);
  }
}

