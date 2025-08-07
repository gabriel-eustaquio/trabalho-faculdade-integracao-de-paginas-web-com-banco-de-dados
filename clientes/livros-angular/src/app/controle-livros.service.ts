import { Injectable } from '@angular/core';
import { Livro } from './livro';
import mongoose from 'mongoose';

@Injectable({
  providedIn: 'root',
})
export class ControleLivrosService {
  baseURL = 'http://localhost:3030/livros';

  constructor() {}

  async obterLivros(): Promise<Livro[]> {
    const response = await fetch(this.baseURL, { method: 'GET' });
    if (!response.ok) {
      throw new Error('Falha ao obter livros');
    }
    const data = await response.json();
    console.log(data);

    return data.map(
      (item: any) =>
        new Livro(
          item._id,
          item.codEditora,
          item.titulo,
          item.resumo,
          item.autores
        )
    );
  }

  async excluir(codigo: string): Promise<boolean> {
    const response = await fetch(`${this.baseURL}/${codigo}`, {
      method: 'DELETE',
    });
    return response.ok;
  }

  async incluir(livro: Livro): Promise<boolean> {
    const idValido = new mongoose.Types.ObjectId();
    const livroMongo = {
      _id: idValido,
      codEditora: livro.codEditora,
      titulo: livro.titulo,
      resumo: livro.resumo,
      autores: livro.autores,
    };

    const response = await fetch(this.baseURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(livroMongo),
    });
    console.log(response);

    return response.ok;
  }
}
