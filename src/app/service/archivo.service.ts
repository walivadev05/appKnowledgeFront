import { Injectable } from '@angular/core';
import { GenericService } from './generic.service';
import { ArchivoKrecord } from '../model/archivoKrecord';
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { archivosDTO } from '../dto/archivosDTO';
import { Krecord } from '../model/krecord';

@Injectable({
  providedIn: 'root',
})
export class ArchivoService extends GenericService<ArchivoKrecord> {
  private ArchivoChange: Subject<ArchivoKrecord[]> = new Subject<
    ArchivoKrecord[]
  >();
  private messageChange: Subject<string> = new Subject<string>();

  constructor(protected override http: HttpClient) {
    super(http, `${environment.HOST}/archivo`);
  }

  getArchivoChange() {
    return this.ArchivoChange.asObservable();
  }

  setArchivoChange(data: ArchivoKrecord[]) {
    this.ArchivoChange.next(data);
  }

  getMessageChange() {
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string) {
    this.messageChange.next(data);
  }

  //Deshabilitar categorias
  deshabilitarArchivo(id: number) {
    return this.http.put(`${this.url}/deshabilitarArchivo/${id}`, {});
  }

  //Listar sistemas activas
  listarArchivosActivosPorKrecord(
    idKrecord: number
  ): Observable<ArchivoKrecord[]> {
    console.log(idKrecord);
    return this.http.get<ArchivoKrecord[]>(
      `${this.url}/listarArchivosActivosPorKrecord/${idKrecord}`
    );
  }

  guardarArchivos(kr:Krecord,listadoArchivos:archivosDTO[]) {
    //console.log(listadoArchivos);
    let formdata: FormData = new FormData();
    for (const file of listadoArchivos) { 
      formdata.append('files', file.file, file.nombre); 
    }
    const knowledgeBlob = new Blob([JSON.stringify(kr)], {
      type: 'application/json',
    });
    formdata.append('krecord', knowledgeBlob);
  
    return this.http.post(`${this.url}/guardarArchivo`, formdata, {
      responseType: 'text',
    });
  }
}
