import { Injectable } from '@angular/core';
import { GenericService } from './generic.service';
import { RConsulta } from '../model/rConsulta';
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class RconsultaService extends GenericService<RConsulta> {

  private rConsultaChange: Subject<RConsulta[]> = new Subject<RConsulta[]>();
  private messageChange: Subject<string> = new Subject<string>();

  constructor(protected override http: HttpClient) {
    super(http, `${environment.HOST}/rconsulta`);
  }

  getrConsultaChange() {
    return this.rConsultaChange.asObservable();
  }

  setrConsultaChange(data: RConsulta[]) {
    this.rConsultaChange.next(data);
  }

  getMessageChange() {
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string) {
    this.messageChange.next(data);
  }

  //Deshabilitar Consultas
  deshabilitarRConsulta(id: number, opcion: number) {
    return this.http.put(`${this.url}/deshabilitarRConsulta/${id}/${opcion}`, {});
  }

  //Listar consultas activas
  listaRConsultaActivas(): Observable<RConsulta[]> {
    return this.http.get<RConsulta[]>(`${this.url}/listaRConsultaActivas`);
  }
  //Buscar por tituloo
  busquedadQueryTitulo(titulo: string) {
    return this.http.get<RConsulta[]>(`${this.url}/busquedadQueryTitulo/${titulo}`);
  }

  
//Busquedad de registro por campo y texto determinado
  busquedadQueryPorCampo(campo: string,filtro: string) {
    return this.http.get<RConsulta[]>(`${this.url}/busquedadQueryPorCampo/${campo}/${filtro}`);
  }



}
