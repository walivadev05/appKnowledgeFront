import { Component, OnInit, ViewChild } from '@angular/core';
import { MaterialModule } from '../../material/material.module';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { NgFor } from '@angular/common';
import { KnowledgeService } from '../../service/knowledge.service';
import { DomSanitizer } from '@angular/platform-browser';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { NotaService } from '../../service/nota.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { KrecordDTO } from '../../dto/krecordDTO';
import { Krecord } from '../../model/krecord';
import { Nota } from '../../model/nota';
import { NotasEdicionComponent } from '../notas/notas-edicion/notas-edicion.component';
import { KnowledgeActualizarComponent } from '../knowledge/knowledge-actualizar/knowledge-actualizar.component';

@Component({
  selector: 'app-monitoreo',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor],
  templateUrl: './monitoreo.component.html',
  styleUrl: './monitoreo.component.css'
})
export class MonitoreoComponent implements OnInit {
  //Declaramos las columnas a mostrar en el datasource

  // displayedColumns: string[] = [
  //   //'ticket', 
  //   'sistema',
  //   'titulo',
  //   'categoria',
  //   'Base',
  //   'acciones',
  // ];

  columnsToDisplay = ['Ticket', 'Issue', 'Titulo', 'Sistema', 'Categoria', 'Responsable', 'Estado'];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'acciones', 'expand'];
  expandedElement: KrecordDTO | null;
  dataSource = new MatTableDataSource<KrecordDTO>();
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  //variable para mostrar datos del registro
  mostrarRC: boolean = true;

  //Variables
  id!: number;
  krec!: Krecord;
  regkrec: Krecord = new Krecord();
  //routeSub!: Subscription;
  operacion: string = 'LISTADO MONITOREO DE INCIDENCIAS';
  lstKrecord: Krecord[] = [];

  //variable para lista de dto registro de conocimiento
  lstKrecordDTO: KrecordDTO[] = [];

  //listado de notas
  listaNotas: Nota[] = [];

  //mostrar fecha
  mosfecha: string;



  //Constructor
  constructor(
    private krecordService: KnowledgeService,
    private _route: ActivatedRoute,
    private sanitization: DomSanitizer,
    private _snackBar: MatSnackBar,
    private dialog: MatDialog,
    private notaService: NotaService
  ) { }

  //metodo inicial

  ngOnInit(): void {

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

    this.CargarTableDTO();
  }


  //Enlazamos el filtro con el datasource, de acuerdo al dato ingresado.
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toUpperCase();
  }

  CargarTableDTO() {
    this.lstKrecordDTO = [];
    this.krecordService.listadoTicketsMonitoreo().subscribe((data) => {
      //console.log(data);
      data.forEach((kr) => {
        let krdto: KrecordDTO = new KrecordDTO();
        krdto.objkrecord = kr;
        krdto.idKrecord = kr.idKrecord;
        krdto.Ticket = kr.ticket;
        krdto.Titulo = kr.titleError;
        krdto.nombreArchivo = kr.nombreArchivo;
        krdto.idSistema = kr.sistem.idSistema;
        krdto.Sistema = kr.sistem.description;
        krdto.idCategoria = kr.categoria.idCategoria;
        krdto.Categoria = kr.categoria.description;
        //base de datos
        krdto.idParametro = kr.parametro.correlativo;
        krdto.des_parametro = kr.parametro.titulo;
        //estado 
        krdto.Estado = kr.estado.titulo;
        krdto.objEstado = kr.estado;
        //responsable
        krdto.Responsable = kr.responsable.titulo;
        krdto.objResponsable = kr.responsable;
        krdto.Issue = kr.issue;

        this.lstKrecordDTO.push(krdto);
      });
      this.dataSource = new MatTableDataSource<KrecordDTO>(this.lstKrecordDTO);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  CargarTableDTO1(data: Krecord[]) {
    this.lstKrecordDTO = [];

    //console.log(data);
    data.forEach((kr) => {
      let krdto: KrecordDTO = new KrecordDTO();
      krdto.objkrecord = kr;
      krdto.idKrecord = kr.idKrecord;
      krdto.Ticket = kr.ticket;
      krdto.Titulo = kr.titleError;
      krdto.nombreArchivo = kr.nombreArchivo;
      krdto.idSistema = kr.sistem.idSistema;
      krdto.Sistema = kr.sistem.description;
      krdto.idCategoria = kr.categoria.idCategoria;
      krdto.Categoria = kr.categoria.description;
      //base de datos
      krdto.idParametro = kr.parametro.correlativo;
      krdto.des_parametro = kr.parametro.titulo;
      //estado  
      krdto.Estado = kr.estado.titulo;
      krdto.objEstado = kr.estado;
      //responsable
      krdto.Responsable = kr.responsable.titulo;
      krdto.objResponsable = kr.responsable;
      krdto.Issue = kr.issue;

      this.lstKrecordDTO.push(krdto);
    });
    this.dataSource = new MatTableDataSource<KrecordDTO>(this.lstKrecordDTO);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  checkChildren(): boolean {
    return this._route.children.length > 0;
  }


  /** Checks whether an element is expanded. */
  isExpanded(element: KrecordDTO) {
    return this.expandedElement === element;
  }

  /** Toggles the expanded state of an element. */
  toggle(element: KrecordDTO) {
    //    console.log('PASO ');
    this.CargarNotas(element.idKrecord);
    this.expandedElement = this.isExpanded(element) ? null : element;
  }

  CargarNotas(idKrecord: number) {
    //this.CargarNotas(element.idKrecord);
    //console.log(idKrecord);
    this.notaService.obtenerNotasMonitoreo(idKrecord).subscribe((data) => {
      //console.log(data);
      this.listaNotas = data;
    });
  }

  deleteNotas(idNota: number, ticket: string) {
    this.notaService
      .deshabilitarNotaPorKrecord(idNota, ticket)
      .subscribe((data) => {
        this.krecordService.obtenerPorTicket(ticket).subscribe((data) => {
          //this.verkrecord(data.idKrecord);
        });
      });
  }

  registrarDialogNota(knowDTO: KrecordDTO) {
    knowDTO.tipoNota = 2
    const dialogRef = this.dialog.open(NotasEdicionComponent, {
      width: '500px',
      data: knowDTO,
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe({
      next: (val) => {
        //this.verkrecord(val.idKrecord);
        this.toggle(val)
        //console.log(val.idKrecord);
      },
    });
  }


  actualizarRegKnow(knowDTO: KrecordDTO) {
    this.krecordService.obtenerConocimientoPorIdKrecord(knowDTO.idKrecord).subscribe((data) => {
      //console.log(data);
      const dialogRef = this.dialog.open(KnowledgeActualizarComponent, {
        width: '500px',
        data: data,
        disableClose: true,
      });
      dialogRef.afterClosed().subscribe({
        next: (val) => {
          //this.verkrecord(val.idKrecord);
          this.toggle(val)
          //console.log(val.idKrecord);
        },
      });
    });
  }

  quitarMonitoreo(knowDTO: KrecordDTO) {
  this.krecordService.actualizarChekMonitoreoKrecord(knowDTO.idKrecord).subscribe((data) => {
      this.krecordService.setMessageChange('SE REMOVIO TICKET DE LA LISTA DE MONITOREO!!');
      this.CargarTableDTO();
    }
  )}

  okMonitoreo(knowDTO: KrecordDTO) {
    console.log(knowDTO);
  this.krecordService.actualizarChkSolucionMonitoreoKrecord(knowDTO.idKrecord).subscribe((data) => {
      this.krecordService.setMessageChange('REGISTRO SOLUCIONADO PASO A LISTADO DE LOGROS!!');
      this.CargarTableDTO();
    }
  )}
}
