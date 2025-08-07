import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Livro } from '../livro';
import { Editora } from '../editora';
import { ControleEditoraService } from '../controle-editora.service';
import { ControleLivrosService } from '../controle-livros.service';

@Component({
  selector: 'app-livro-dados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './livro-dados.component.html',
  styleUrls: ['./livro-dados.component.css'],
})
export class LivroDadosComponent implements OnInit {
  public livro: Livro = new Livro('', 1, '', '', ['']); 
  public autoresForm: string = '';
  public editoras: Array<Editora> = [{ codEditora: 1, nome: 'Teste' }];

  constructor(
    public servEditora: ControleEditoraService,
    public servLivros: ControleLivrosService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
  }

  incluir = (): void => {
    this.livro.autores = this.autoresForm.split('\n');
    this.servLivros
      .incluir(this.livro)
      .then(() => {
        this.router.navigateByUrl('/lista');
      })
      .catch((error) => {
        console.error('Erro ao incluir livro:', error);
        alert('Falha ao incluir livro.');
      });
  };
}
