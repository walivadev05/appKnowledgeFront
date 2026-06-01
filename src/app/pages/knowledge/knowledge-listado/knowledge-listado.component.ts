import { Component, model, OnInit, ViewChild } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { Krecord } from '../../../model/krecord';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { KnowledgeService } from '../../../service/knowledge.service';
import { Subscription, switchMap } from 'rxjs';
import { Kpicture } from '../../../model/kpicture';
import { DomSanitizer } from '@angular/platform-browser';
import { MatSnackBar } from '@angular/material/snack-bar';
import * as XLSX from 'xlsx';
import { Reportekrecord } from '../../../model/Reportekrecord';
import { KrecordDTO } from '../../../dto/krecordDTO';
import { MatDialog } from '@angular/material/dialog';
import { NotasEdicionComponent } from '../../notas/notas-edicion/notas-edicion.component';
import { NotaService } from '../../../service/nota.service';
import { Nota } from '../../../model/nota';
import { archivosDTO } from '../../../dto/archivosDTO';
import { ArchivoKrecord } from '../../../model/archivoKrecord';
import { ArchivoService } from '../../../service/archivo.service';
import moment from 'moment';
import { SistemaService } from '../../../service/sistema.service';
import { Sistema } from '../../../model/sistema';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-knowledge-listado',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor],
  templateUrl: './knowledge-listado.component.html',
  styleUrl: './knowledge-listado.component.css',
})
export class KnowledgeListadoComponent implements OnInit {
  form: FormGroup;
  mensaje: string;
  //Declaramos las columnas a mostrar en el datasource
  displayedColumns: string[] = [
    'ticket',
    'sistema',
    'titulo',
    'categoria',
    'Base',
    'acciones',
  ];
  dataSource = new MatTableDataSource<KrecordDTO>();

  //Enlazamos el ordenamiento y paginacion al datasource

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  //variable para mostrar datos del registro
  mostrarRC: boolean = true;

  //Variables

  id!: number;
  krec!: Krecord;
  //routeSub!: Subscription;
  operacion: string = 'LISTADO KNOWLEDGE';
  imagenData: any;
  idImg!: number;
  lstKpicture: Kpicture[] = [];
  lstKrecord: Krecord[] = [];

  lstArchivos: ArchivoKrecord[] = [];

  //intancia de registro de conocimiento
  repk: Reportekrecord = new Reportekrecord();
  lstExcelKrecord: Reportekrecord[] = [];

  //variable para imagenes
  public previsualizar: string;

  //variable para lista de dto registro de conocimiento
  lstKrecordDTO: KrecordDTO[] = [];
  lstKrecordDTO1: KrecordDTO[] = [];

  //listado de notas
  listaNotas: Nota[] = [];

  //mostrar la imagen principal
  url?: string;

  //mostrar fecha
  mosfecha: string;

  //variable agregar archivos
  listadoArchivos: archivosDTO[] = [];

  opcMonitoreo = false;

  //para cargar combo de sistemas
  tipoSis: Sistema[] = [];
  selectedtipoSistema: number | undefined;
  objkrec: Krecord = new Krecord();


  //Constructor
  constructor(
    private fb: FormBuilder,
    private krecordService: KnowledgeService,
    private _route: ActivatedRoute,
    private sanitization: DomSanitizer,
    private _snackBar: MatSnackBar,
    private dialog: MatDialog,
    private notaService: NotaService,
    private archivoService: ArchivoService,
    private sistemaService: SistemaService,
  ) { }

  //metodo inicial

  ngOnInit(): void {

    this.form = new FormGroup({
      sistema: new FormControl(''),
    });

    this.initForm()

  }

  //Enlazamos el filtro con el datasource, de acuerdo al dato ingresado.
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    //    console.log(filterValue);
    this.dataSource.filter = filterValue.trim().toUpperCase();
  }

  // CargarTable(data: Krecord[]) {
  //   this.dataSource = new MatTableDataSource<Krecord>(data);
  //   this.dataSource.paginator = this.paginator;
  //   this.dataSource.sort = this.sort;
  //   this.paginator._intl.itemsPerPageLabel = 'Items por pagina';
  // }

  initForm() {
    // this.dataSource.filterPredicate = function(data, filter: string): boolean {
    //   return data.sistem.description.toUpperCase().includes(filter) || data.titleError.toUpperCase().includes(filter) || data.categoria.description.toUpperCase() === filter;
    // };

    this.form = new FormGroup({
      sistema: new FormControl(0),
    });

    this.krecordService.getKnowledgeChange().subscribe((data) => {
      //console.log(data);
      this.CargarTableDTO1(data);
    });

    this.krecordService.getMessageChange().subscribe((data) =>
      this._snackBar.open(data, 'INFO', {
        duration: 2000,
        horizontalPosition: 'right',
        verticalPosition: 'bottom',
      })
    );
    this.sistemaService.listarSistemasActivas().subscribe((data) => (this.tipoSis = data));

    // this.krecordService.findAll().subscribe((data) => this.CargarTable(data));
    this.CargarTableDTO();

  }

  CargarTableDTO() {
    this.lstKrecordDTO = [];
    this.krecordService.listadoTicketsActivos().subscribe((data) => {
      //console.log(data);
      data.forEach((kr) => {
        //console.log(kr);
        let krdto: KrecordDTO = new KrecordDTO();
        krdto.idKrecord = kr.idKrecord;
        krdto.Ticket = kr.ticket;
        krdto.Titulo = kr.titleError;
        krdto.nombreArchivo = kr.nombreArchivo;
        krdto.idSistema = kr.sistem.idSistema;
        krdto.Sistema = kr.sistem.description;
        krdto.idCategoria = kr.categoria.idCategoria;
        krdto.Categoria = kr.categoria.description;

        krdto.idParametro = kr.parametro.correlativo;
        krdto.des_parametro = kr.parametro.titulo;

        this.lstKrecordDTO.push(krdto);
      });

      this.dataSource = new MatTableDataSource<KrecordDTO>(this.lstKrecordDTO);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.paginator._intl.itemsPerPageLabel = 'Items por pagina';
    });
  }

  CargarTableDTO1(data: Krecord[]) {
    this.lstKrecordDTO = [];
    data.forEach((kr) => {
      //console.log(kr);
      let krdto: KrecordDTO = new KrecordDTO();
      krdto.idKrecord = kr.idKrecord;
      krdto.Ticket = kr.ticket;
      krdto.Titulo = kr.titleError;
      krdto.nombreArchivo = kr.nombreArchivo;
      krdto.idSistema = kr.sistem.idSistema;
      krdto.Sistema = kr.sistem.description;
      krdto.idCategoria = kr.categoria.idCategoria;
      krdto.Categoria = kr.categoria.description;

      krdto.idParametro = kr.parametro.correlativo;
      krdto.des_parametro = kr.parametro.titulo;
      /*
     
     krdto.description = kr.description;
      krdto.des_solucion = kr.des_solucion;
      krdto.tituloConsulta = kr.rconsulta.titulo;
      krdto.prevquery = kr.rconsulta.prevquery;
      krdto.primquery = kr.rconsulta.primquery;
      krdto.estadoConsulta = kr.rconsulta.estadoreg;

      krdto.idParametro = kr.parametro.correlativo;
      krdto.des_parametro = kr.parametro.titulo;

      krdto.issue = kr.issue; */

      /* krdto.url = kr.url; */
      /*   krdto.idKpicture = kr.listKpicture[0].idKpicture;
      krdto.filename = kr.listKpicture[0].filename; */
      this.lstKrecordDTO.push(krdto);
    });

    this.dataSource = new MatTableDataSource<KrecordDTO>(this.lstKrecordDTO);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.paginator._intl.itemsPerPageLabel = 'Items por pagina';
  }

  checkChildren(): boolean {
    return this._route.children.length > 0;
  }

  /* BACKUP DE FUNCION verkrecord
   //LOGICA PARA MOSTRAR IMAGEN//
  verkrecord(krecord: KrecordDTO) {
    this.mostrarRC = true;
    this.lstKrecord = [];
    this.lstArchivos = [];
    this.url = '';
    let objarch1: ArchivoKrecord = new ArchivoKrecord();

    this.krecordService.findById(krecord.idKrecord).subscribe((data) => {
      console.log(data);
      this.lstKrecord.push(data);

      //se carga los archivos url del RC
      this.lstArchivos = this.lstKrecord[0].listArchivoKrecord;

      //se carga url principal del RC
      objarch1 = this.lstArchivos.find((arch) => arch.tipoArchivo === 1)!;
      if (objarch1 != null) this.url = objarch1.url;

      //console.log(this.lstKrecord);
      /*
      this.lstKrecord[0].listKpicture.forEach((img) => {
        this.krecordService
          .leerArchivo(Number(img.idKpicture))
          .subscribe((imgbyte) => {
            this.convertir(imgbyte);
          });
      });*/
  //this.CargarNotas(krecord);
  //this.convertir(data);
  //console.log(this.lstKpicture);
  //});
  //}
  //*/

  //   actualizarMonitoreo(idKrecord: number){
  // console.log('INGRESO');
  //   }
  //LOGICA PARA MOSTRAR IMAGEN//
  verkrecord(idKrecord: number) {
    this.lstKrecordDTO1 = [];
    this.mostrarRC = true;
    this.lstKrecord = [];
    this.lstArchivos = [];
    this.url = '';
    let objarch1: ArchivoKrecord = new ArchivoKrecord();


    this.krecordService.findById(idKrecord).subscribe((kr) => {
      //console.log(data);
      //this.lstKrecord.push(data);
      //this.mosfecha = moment(this.lstKrecord[0].fechaReg).format(
      //'DD-MM-YYYY HH:mm:ss'

      let krdto: KrecordDTO = new KrecordDTO();

      krdto.objkrecord = kr
      krdto.idKrecord = kr.idKrecord;
      krdto.Ticket = kr.ticket;
      krdto.Titulo = kr.titleError;
      krdto.nombreArchivo = kr.nombreArchivo;
      krdto.idSistema = kr.sistem.idSistema;
      krdto.Sistema = kr.sistem.description;
      krdto.idCategoria = kr.categoria.idCategoria;
      krdto.Categoria = kr.categoria.description;
      krdto.idParametro = kr.parametro.correlativo;
      krdto.des_parametro = kr.parametro.titulo;
      this.lstKrecordDTO1.push(krdto);


      this.mosfecha = moment(this.lstKrecordDTO1[0].objkrecord.fechaReg).format(
        'DD-MM-YYYY HH:mm:ss'
      );
      //se carga los archivos url del RC
      //this.lstArchivos = this.lstKrecord[0].listArchivoKrecord;
      //utilizando filter para mostrar los archivos en true.

      this.lstArchivos = this.lstKrecordDTO1[0].objkrecord.listArchivoKrecord.filter(
        (arch) => arch.estadoreg != false
      );

      //se carga url principal del RC
      objarch1 = this.lstArchivos.find((arch) => arch.tipoArchivo === 1)!;
      if (objarch1 != null) this.url = objarch1.url;


      //this.CargarNotas(this.lstKrecord[0].ticket);
      this.CargarNotas(this.lstKrecordDTO1[0].idKrecord);

      //console.log(this.lstKrecordDTO);
      //console.log(this.lstKrecord);
      /* logica para agregar imagenes
      this.lstKrecord[0].listKpicture.forEach((img) => {
        this.krecordService
          .leerArchivo(Number(img.idKpicture))
          .subscribe((imgbyte) => {
            this.convertir(imgbyte);
          });
      });*/

      //this.convertir(data);
      //console.log(this.lstKpicture);
    });
  }

  //CargarNotas(ticket: string) {
  CargarNotas(idKrecord: number) {
    //console.log(idKrecord);
    this.notaService.listarNotasActivasPorKrecord(idKrecord).subscribe((data) => {
      //console.log(data);
      this.listaNotas = data;
    });
  }

  deleteNotas(idNota: number, ticket: string) {
    this.notaService
      .deshabilitarNotaPorKrecord(idNota, ticket)
      .subscribe((data) => {
        this.krecordService.obtenerPorTicket(ticket).subscribe((data) => {
          this.verkrecord(data.idKrecord);
        });
      });
  }

  convertir(data: any) {
    let reader = new FileReader();
    reader.readAsDataURL(data);
    reader.onloadend = () => {
      let x = reader.result;
      //console.log('conver');
      this.setear(x);
    };
  }
  setear(x: any) {
    //console.log('saniti');
    this.imagenData = this.sanitization.bypassSecurityTrustResourceUrl(x);
  }

  extraerBase64 = async ($event: any) =>
    new Promise((resolve, reject) => {
      try {
        const unsafeImg = window.URL.createObjectURL($event);
        const image = this.sanitization.bypassSecurityTrustUrl(unsafeImg);
        const reader = new FileReader();
        reader.readAsDataURL($event);
        reader.onload = () => {
          resolve({
            base: reader.result,
          });
        };
        reader.onerror = (error) => {
          resolve({
            base: null,
          });
        };
        return null;
      } catch (e) {
        return null;
      }
    });

  //LOGICA PARA EXTRAR DATA EN EXCEL//
  exportarExcel() {
    this.krecordService.findAll().subscribe((data) => {
      console.log(data);
      data.forEach((kr) => {
        let repk1: Reportekrecord = new Reportekrecord();

        repk1.idKrecord = kr.idKrecord;
        repk1.ticket = kr.ticket;
        repk1.idSistema = kr.sistem.idSistema;
        repk1.des_sistema = kr.sistem.description;
        repk1.idCategoria = kr.categoria.idCategoria;
        repk1.des_categoria = kr.categoria.description;
        repk1.idPrefijo = kr.parametro.prefijo;
        repk1.idCorrelativo = kr.parametro.correlativo;
        repk1.des_base = kr.parametro.titulo;

        repk1.titleError = kr.titleError;
        repk1.description = kr.description;
        repk1.des_solucion = kr.des_solucion;

        repk1.titulo_query = kr.rconsulta.titulo;
        repk1.prevquery = kr.rconsulta.prevquery;
        repk1.query = kr.rconsulta.primquery;

        /*  repk1.idKpicture = kr.listKpicture[0].idKpicture;
        repk1.filename = kr.listKpicture[0].filename; */
        repk1.nombreArchivo = kr.nombreArchivo;
        repk1.url = kr.listArchivoKrecord[0].url;

        this.lstExcelKrecord.push(repk1);
      });
      //console.log(this.lstExcelKrecord);
      const ws = XLSX.utils.json_to_sheet(this.lstExcelKrecord);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'PlaceHolder');
      XLSX.writeFile(wb, 'BaseConocimiento.xlsx');
    });
  }

  /////////////Logica registrar notas//////////////////
  // downloadfile(filename: String) :void {
  //   this.krecordService.downloadfile(filename).subscribe((data) => {
  //     console.log(data);
  //     const blob=  new Blob([data]);
  //       const url= window.URL.createObjectURL(blob);
  //       window.open(url);
  //       console.log("exito");
  //   });
  // }

  // registrarDialogNota(krecord: Krecord) {

  //   const dialogRef = this.dialog.open(NotasEdicionComponent, {
  //     width: '500px',
  //     data: krecord,
  //     disableClose: true,
  //   });
  //   dialogRef.afterClosed().subscribe({
  //     next: (val) => {
  //       this.verkrecord(val.idKrecord);
  //       console.log(val.idKrecord);
  //     },
  //   });
  // }

  //backup
  registrarDialogNota(knowDTO: KrecordDTO) {
    knowDTO.tipoNota = 1
    const dialogRef = this.dialog.open(NotasEdicionComponent, {
      width: '500px',
      data: knowDTO,
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe({
      next: (val) => {
        this.verkrecord(val.idKrecord);
      },
    });
  }

  //Manejo de archivos:
  deleteArchivos(idArchivoKrec: number, idKrecord: number) {
    this.archivoService.deshabilitarArchivo(idArchivoKrec).subscribe(() => {
      this.verkrecord(idKrecord);
      this.krecordService.setMessageChange('ARCHIVO ELIMINADO!');
    });
  }

  selectFile(e: any, kr: Krecord) {
    //console.log(e.target.files);
    //console.log(this.listadoArchivos);
    this.listadoArchivos = [];
    //cargamos los archivos adjuntos al array de archivos.
    for (let i = 0; i < e.target.files.length; i++) {
      let objarch = new archivosDTO();
      objarch.index = i + 1;
      objarch.tipo = 2;
      objarch.nombre = e.target.files[i].name;
      objarch.file = e.target.files[i];
      this.listadoArchivos.push(objarch);
    }
    this.archivoService
      .guardarArchivos(kr, this.listadoArchivos)
      .subscribe((data) => {
        //console.log(data);
        this._snackBar.open(data, 'INFO', {
          duration: 2000,
          horizontalPosition: 'right',
          verticalPosition: 'bottom',
        });
        this.verkrecord(kr.idKrecord);
      });
  }

  selectSistema(id: any) {
    if (id != undefined) {
      this.objkrec.sistem = this.tipoSis.find((sist) => sist.idSistema === id)!;
      //console.log(this.objCliente.tipodocumento);
    }

  }

  buscar() {
    //console.log(this.selectedtipoSistema);
    //console.log(this.objkrec.sistem.idSistema);
    //this.form.reset();
    if (this.selectedtipoSistema != undefined) {
      if (this.selectedtipoSistema === 0) {
        this.CargarTableDTO();
      } else {
        this.lstKrecordDTO = [];
        this.krecordService.buscarPorSistema(this.objkrec.sistem.idSistema).subscribe((data) => {
          this.CargarTableDTO1(data);
        });
      }
    }


  }

  DeshabilitarRegConocimiento(id: number, opc: number) {
    this.mensaje = 'REGISTRO DESHABILITADA!';
    if (opc == 1) {
      this.mensaje = 'REGISTRO HABILITADA!';
    }

    this.krecordService
      .deshabilitarKrecord(id)
      .pipe(switchMap(() => this.krecordService.listadoTicketsActivos()))
      .subscribe((data) => {
        //this.CargarTable(data);
        this.CargarTableDTO1(data);
        this.krecordService.setMessageChange(this.mensaje);
      });
  }

}
