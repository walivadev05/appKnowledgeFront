import { Injectable } from '@angular/core';
import { GenericService } from './generic.service';
import { Krecord } from '../model/krecord';
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Kpicture } from '../model/kpicture';
import { archivosDTO } from '../dto/archivosDTO';

@Injectable({
  providedIn: 'root',
})
export class KnowledgeService extends GenericService<Krecord> {
  //private url: string =`${environment.HOST}/mesas`; //lo nuevo como se concatena cadenas

  private knowledgeChange: Subject<Krecord[]> = new Subject<Krecord[]>();
  private messageChange: Subject<string> = new Subject<string>();


  //constructor(private http: HttpClient) { }
  constructor(protected override http: HttpClient) {
    super(http, `${environment.HOST}/knowledge`);
  }


  getKnowledgeChange() {
    return this.knowledgeChange.asObservable();
  }

  setKnowledgeChange(data: Krecord[]) {
    this.knowledgeChange.next(data);
  }

  getMessageChange() {
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string) {
    this.messageChange.next(data);
  }

  //logica de guardar registro de conocimiento e imagen.

  guardarKnowledge(krecord: Krecord, listadoArchivos: archivosDTO[]) {

    let formdata: FormData = new FormData();
    for (const file of listadoArchivos) {
      formdata.append('files', file.file, file.nombre);
    }

    const knowledgeBlob = new Blob([JSON.stringify(krecord)], {
      type: 'application/json',
    });
    formdata.append('krecord', knowledgeBlob);

    //console.log(krecord);

    return this.http.post(`${this.url}/guardarkrecord`, formdata, {
      responseType: 'text',
    });
  }

  /* VERSION GUARDAR 1
  guardarKnowledge(krecord: Krecord, data: File, data2: File) {
     let formdata: FormData = new FormData();
     formdata.append('file', data);
     formdata.append('file2', data2);
 
     const knowledgeBlob = new Blob([JSON.stringify(krecord)], {
       type: 'application/json',
     });
 
     formdata.append('krecord', knowledgeBlob);
 
     //console.log(krecord);
 
     return this.http.post(`${this.url}/guardarkrecord`, formdata, {
       responseType: 'text',
     });
   } */

  //logica de guardar registro de conocimiento e imagen.

  /* actualizarKnowledge(idkrecord:number, krecord: Krecord, listadoArchivos:archivosDTO[]) {
   let formdata: FormData = new FormData();
   const idkrecordBlob = new Blob([JSON.stringify(idkrecord)], {
     type: 'application/json',
   });
   formdata.append('idkrecord', idkrecordBlob);
 
 
   for (const file of listadoArchivos) { 
     formdata.append('files', file.file, file.nombre); 
   }
     
   const knowledgeBlob = new Blob([JSON.stringify(krecord)], {
     type: 'application/json',
   });
   formdata.append('krecord', knowledgeBlob);
 
   //console.log(krecord);
 
   return this.http.put(`${this.url}/actualizarkrecord`, formdata, {
     responseType: 'text',
   });
 } */



  listarImagenesPorKrecord(id: number) {
    return this.http.get<Kpicture[]>(
      `${this.url}/listarImagenesPorKrecord/${id}`
    );
  }

  leerArchivo(id: number) {
    return this.http.get(`${this.url}/leerArchivo/${id}`, {
      responseType: 'blob',
    });
  }

  listarKrecords() {
    return this.http.get<Krecord[]>(`${this.url}/listarKrecords`);
  }

  //logica de cargar arhivos

  //logica de guardar archivos en el servidor remoto.

  UploadFile(formdata: FormData): Observable<any> {
    return this.http.post(`${this.url}/upload`, formdata);
  }

  //logica de guardar archivos en el servidor remoto.
  downloadfile(filename: String) {
    return this.http.get(`${this.url}/descargar/${filename}`, {
      responseType: 'blob',
    });
  }

  obtenerPorTicket(ticket: string) {
    return this.http.get<Krecord>(`${this.url}/obtenerPorTicket/${ticket}`);
  }

  listadoTicketsMonitoreo() {
    return this.http.get<Krecord[]>(`${this.url}/listadoTicketsMonitoreo`);
  }

  //Deshabilitar Consultas
  actualizarEstadoKnowledge(idKrecord: number, id_estado: number, id_responsable: number) {
    return this.http.put(`${this.url}/actualizarEstadoKnowledge/${idKrecord}/${id_estado}/${id_responsable}`, {});
  }

  buscarPorSistema(idSistema: number) {
    return this.http.get<Krecord[]>(`${this.url}/buscarPorSistema/${idSistema}`);
  }

    //Deshabilitar Consultas
  deshabilitarKrecord(idKrecord: number) {
    return this.http.put(`${this.url}/deshabilitarKrecord/${idKrecord}`, {});
  }

  listadoTicketsActivos() {
    return this.http.get<Krecord[]>(`${this.url}/listadoTicketsActivos`);
  }

  obtenerConocimientoPorIdKrecord(idKrecord: number) {
    return this.http.get<Krecord>(`${this.url}/obtenerConocimientoPorIdKrecord/${idKrecord}`);
  }

  actualizarChekMonitoreoKrecord(idKrecord: number) {
    return this.http.put(`${this.url}/actualizarChekMonitoreoKrecord/${idKrecord}`, {});
  }

  actualizarChkSolucionMonitoreoKrecord(idKrecord: number) {
    console.log(idKrecord);
    return this.http.put(`${this.url}/actualizarChkSolucionMonitoreoKrecord/${idKrecord}`, {});
  }

  listadoTicketsLogros() {
    return this.http.get<Krecord[]>(`${this.url}/listadoTicketsLogros`);
  }

  busquedadTicketTitulo( titleError: string) {
    return this.http.get<Krecord[]>(`${this.url}/busquedadTicketTitulo/${titleError}`);

  }

}
