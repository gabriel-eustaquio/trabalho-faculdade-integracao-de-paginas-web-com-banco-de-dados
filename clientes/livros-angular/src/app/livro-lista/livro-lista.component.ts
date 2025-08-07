import { Component, OnInit } from '@angular/core';
import { Editora } from '../editora';
import { Livro } from '../livro';
import { ControleEditoraService } from '../controle-editora.service';
import { ControleLivrosService } from '../controle-livros.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-livro-lista',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './livro-lista.component.html',
  styleUrls: ['./livro-lista.component.css'], 
})
export class LivroListaComponent implements OnInit {
  public editoras: Array<Editora> = [];
  public livros: Array<Livro> = [];

  constructor(
    public servEditora: ControleEditoraService,
    public servLivros: ControleLivrosService
  ) {}

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();

    this.servLivros
      .obterLivros()
      .then((livros) => {
        this.livros = livros;
      })
      .catch((error) => {
        console.error('Erro ao obter livros:', error);
      });
  }

  excluir(codigo: string): void {
    this.servLivros
      .excluir(codigo)
      .then((sucesso) => {
        if (sucesso) {
          return this.servLivros.obterLivros();
        } else {
          alert('Falha ao excluir livro');
          return [];
        }
      })
      .then((livros) => {
        this.livros = livros;
      })
      .catch((error) => {
        console.error('Erro ao excluir livro:', error);
      });
  }

  obterNome = (codEditora: number): string => {
    return 'Editora: ' + this.servEditora.getNomeEditora(codEditora);
  };
}
