import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable({
  providedIn: 'root',
})
export class ControleEditoraService {
  editoras: Array<Editora> = [
    { codEditora: 1, nome: 'global-editora' },
    { codEditora: 2, nome: 'global-editora 2' },
    { codEditora: 3, nome: 'global-editora 3' },
  ];

  constructor() {}

  getNomeEditora(codEditora: number) {
    const editora = this.editoras.filter(
      (item) => item.codEditora == codEditora
    );
    const nomeEditora = editora[0].nome ? editora[0].nome : false;
    return nomeEditora;
  }

  getEditoras() {
    return this.editoras;
  }
}
