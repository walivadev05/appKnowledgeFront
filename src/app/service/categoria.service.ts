import { Injectable } from '@angular/core';
import { Categoria } from '../model/categoria';
import { GenericService } from './generic.service';
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService extends GenericService<Categoria> {

  private categoriaChange: Subject<Categoria[]> = new Subject<Categoria[]>();
  private messageChange: Subject<string> = new Subject<string>();

  constructor(protected override http: HttpClient) {
    super(http, `${environment.HOST}/categoria`);
  }

  getCategoriaChange() {
    return this.categoriaChange.asObservable();
  }

  setCategoriaChange(data: Categoria[]) {
    this.categoriaChange.next(data);
  }

  getMessageChange() {
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string) {
    this.messageChange.next(data);
  }


    //Deshabilitar categorias
    deshabilitarCategoria(id: number,opcion: number) {
      return this.http.put(`${this.url}/deshabilitarCategoria/${id}/${opcion}`, {});
    }
  
     //Listar Categoria activas
     listarCategoriaActivas(): Observable<Categoria[]> {
      return this.http.get<Categoria[]>(`${this.url}/listarCategoriaActivas`);
    }

}
