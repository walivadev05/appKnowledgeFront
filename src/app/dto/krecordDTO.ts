import { ArchivoKrecord } from '../model/archivoKrecord';
import { Krecord } from '../model/krecord';
import { Nota } from '../model/nota';
import { Parametro } from '../model/parametro';
export class KrecordDTO {
  objkrecord: Krecord;
  idKrecord: number;
  Ticket: string;
  Titulo: string;

  nombreArchivo: string;
  idSistema: number;
  Sistema: string;
  idCategoria: number;
  Categoria: string;
  Issue: string;
  idParametro: number;
  des_parametro: string;
  fechaReg: string;
  objEstado: Parametro;
  Estado: string;
  objResponsable: Parametro;
  Responsable: string;
  tipoNota: number;
  url: string;
  listaNotas: Nota[] = [];
  lstArchivos: ArchivoKrecord[] = [];
  /*   
   description: string;    
    des_solucion: string; 
    tituloConsulta:string;  
    prevquery: string;  
    primquery: string;
    estadoConsulta:Boolean;
    
 
     */


  /*  idKpicture: number;
   filename: string; */
}

//agregar tituloconsulta
