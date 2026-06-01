import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { GenericService } from './generic.service';
import { Parametro } from '../model/parametro';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ParametroService extends GenericService<Parametro>{

  constructor(protected override http: HttpClient) {
    super(http, `${environment.HOST}/parametros`);
  }

  private parametroChange: Subject<Parametro[]> = new Subject<Parametro[]>();
  private messageChange: Subject<string> = new Subject<string>();

  ParametroPorPrefijo(id: number) : Observable<Parametro[]> {
    return this.http.get<Parametro[]>(`${this.url}/lstParametroPorPrefijo/${id}`);
    //return this.http.get<parametro[]>(`${this.url}/parametroPrefijo/${id}`);
  }

  
  getParametroChange() {
    return this.parametroChange.asObservable();
  }

  setParametroChange(data: Parametro[]) {
    this.parametroChange.next(data);
  }

  getMessageChange() {
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string) {
    this.messageChange.next(data);
  }

   //Deshabilitar Consultas
   deshabilitarParametro(id: number,opcion: number) {
    return this.http.put(`${this.url}/deshabilitarParametro/${id}/${opcion}`, {});
  }

   //Listar sistemas activas
   listarParametroActivas(): Observable<Parametro[]> {
    return this.http.get<Parametro[]>(`${this.url}/listarParametroActivas`);
  }


}
