import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoService } from '../../core/services/produto.service';

@Component({
  selector: 'app-produto-form',
  template: `
    <div class="card">
      <h2>{{ isEdit ? '✏️ Editar Produto' : '➕ Novo Produto' }}</h2>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="nome">Nome do Produto *</label>
          <input 
            type="text" 
            id="nome" 
            formControlName="nome" 
            class="form-control"
            placeholder="Ex: Notebook">
          <div *ngIf="form.get('nome')?.invalid && form.get('nome')?.touched" class="error">
            Nome é obrigatório
          </div>
        </div>

        <div class="form-group">
          <label for="preco">Preço *</label>
          <input 
            type="number" 
            id="preco" 
            formControlName="preco" 
            step="0.01" 
            min="0"
            class="form-control"
            placeholder="Ex: 3500.00">
          <div *ngIf="form.get('preco')?.invalid && form.get('preco')?.touched" class="error">
            Preço é obrigatório e deve ser maior que zero
          </div>
        </div>

        <div class="form-group">
          <label for="estoque">Estoque *</label>
          <input 
            type="number" 
            id="estoque" 
            formControlName="estoque" 
            min="0"
            class="form-control"
            placeholder="Ex: 10">
          <div *ngIf="form.get('estoque')?.invalid && form.get('estoque')?.touched" class="error">
            Estoque é obrigatório
          </div>
        </div>

        <div *ngIf="mensagem" [class]="'mensagem ' + mensagemTipo">
          {{ mensagem }}
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="form.invalid">
            {{ isEdit ? 'Atualizar' : 'Criar' }} Produto
          </button>
          <button type="button" class="btn btn-secondary" (click)="cancelar()">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .card {
      background: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .card h2 {
      color: #333;
      margin-bottom: 20px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      color: #555;
      font-weight: 500;
    }

    .form-control {
      width: 100%;
      padding: 12px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 16px;
      transition: border-color 0.3s;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
    }

    .error {
      color: #dc3545;
      font-size: 14px;
      margin-top: 5px;
    }

    .form-actions {
      display: flex;
      gap: 10px;
      margin-top: 20px;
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

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-secondary {
      background: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background: #5a6268;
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
export class ProdutoFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  produtoId?: number;
  mensagem = '';
  mensagemTipo = 'sucesso';

  constructor(
    private fb: FormBuilder,
    private produtoService: ProdutoService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      nome: ['', [Validators.required]],
      preco: [0, [Validators.required, Validators.min(0.01)]],
      estoque: [0, [Validators.required, Validators.min(0)]]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'novo') {
      this.isEdit = true;
      this.produtoId = +id;
      this.carregarProduto(this.produtoId);
    }
  }

  carregarProduto(id: number): void {
    this.produtoService.getById(id).subscribe({
      next: (produto) => {
        this.form.patchValue({
          nome: produto.nome,
          preco: produto.preco,
          estoque: produto.estoque
        });
      },
      error: (error) => {
        this.mostrarMensagem('Erro ao carregar produto: ' + error.message, 'erro');
      }
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      const produto = this.form.value;

      if (this.isEdit && this.produtoId) {
        this.produtoService.update(this.produtoId, produto).subscribe({
          next: () => {
            this.mostrarMensagem('Produto atualizado com sucesso!', 'sucesso');
            setTimeout(() => {
              this.router.navigate(['/produtos']);
            }, 1500);
          },
          error: (error) => {
            this.mostrarMensagem('Erro ao atualizar produto: ' + error.message, 'erro');
          }
        });
      } else {
        this.produtoService.create(produto).subscribe({
          next: () => {
            this.mostrarMensagem('Produto criado com sucesso!', 'sucesso');
            setTimeout(() => {
              this.router.navigate(['/produtos']);
            }, 1500);
          },
          error: (error) => {
            this.mostrarMensagem('Erro ao criar produto: ' + error.message, 'erro');
          }
        });
      }
    }
  }

  cancelar(): void {
    this.router.navigate(['/produtos']);
  }

  mostrarMensagem(texto: string, tipo: string): void {
    this.mensagem = texto;
    this.mensagemTipo = tipo;
  }
}

