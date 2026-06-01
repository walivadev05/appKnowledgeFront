import { Injectable } from '@angular/core';
import { Sistema } from '../model/sistema';
import { GenericService } from './generic.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SistemaService extends GenericService<Sistema> {

  private sistemaChange: Subject<Sistema[]> = new Subject<Sistema[]>();
  private messageChange: Subject<string> = new Subject<string>();

  constructor(protected override http: HttpClient) {
    super(http, `${environment.HOST}/sistema`);
  }

  getSistemaChange() {
    return this.sistemaChange.asObservable();
  }

  setSistemaChange(data: Sistema[]) {
    this.sistemaChange.next(data);
  }

  getMessageChange() {
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string) {
    this.messageChange.next(data);
  }

  
    //Deshabilitar Consultas
    deshabilitarSistema(id: number,opcion: number) {
      return this.http.put(`${this.url}/deshabilitarSistema/${id}/${opcion}`, {});
    }
  
     //Listar sistemas activas
     listarSistemasActivas(): Observable<Sistema[]> {
      return this.http.get<Sistema[]>(`${this.url}/listarSistemaActivas`);
    }



}
