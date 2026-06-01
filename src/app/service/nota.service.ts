import { Injectable } from '@angular/core';
import { GenericService } from './generic.service';
import { Nota } from '../model/nota';
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class NotaService extends GenericService<Nota> {

  private notaChange: Subject<Nota[]> = new Subject<Nota[]>();
  private messageChange: Subject<string> = new Subject<string>();

  constructor(protected override http: HttpClient) {
    super(http, `${environment.HOST}/nota`);
  }

  getnotaChange() {
    return this.notaChange.asObservable();
  }

  setnotaChange(data: Nota[]) {
    this.notaChange.next(data);
  }

  getMessageChange() {
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string) {
    this.messageChange.next(data);
  }

  
    //Deshabilitar Consultas
    deshabilitarNotaPorKrecord(idNota:number,ticket: string) {
      return this.http.put(`${this.url}/deshabilitarNotaPorKrecord/${idNota}/${ticket}`, {});
    }
  
     //Listar sistemas activas
     listarNotasActivasPorKrecord(idKrecord: number): Observable<Nota[]> {
      
      return this.http.get<Nota[]>(`${this.url}/listarNotasActivasPorKrecord/${idKrecord}`);
    }

    //Listar de monitoreo de incidencias
     obtenerNotasMonitoreo(idKrecord: number): Observable<Nota[]> {      
      return this.http.get<Nota[]>(`${this.url}/obtenerNotasMonitoreo/${idKrecord}`);
    }

}
