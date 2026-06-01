import { ArchivoKrecord } from "./archivoKrecord";
import { Categoria } from "./categoria";
import { Kpicture } from "./kpicture";
import { Parametro } from "./parametro";
import { RConsulta } from "./rConsulta";
import { Sistema } from "./sistema";

export  class Krecord{
     idKrecord: number;
     ticket: string;
     titleError: string;    
     description: string;
     des_solucion: string;  
     nombreArchivo: string;
     issue:string;
     fechaReg:string;
     check_seg:boolean; 
     chk_solucionado:boolean;
     rconsulta: RConsulta;
     sistem:Sistema;
     categoria: Categoria;
     parametro: Parametro;
     estado: Parametro; 
     responsable: Parametro;
     estadoreg:Boolean;
     //listKpicture: Kpicture[] = [] ;
     listArchivoKrecord: ArchivoKrecord[] = [] ;
}