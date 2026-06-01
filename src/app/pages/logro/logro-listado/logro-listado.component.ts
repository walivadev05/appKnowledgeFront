import { Component, ViewChild } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { NgFor } from '@angular/common';
import { KrecordDTO } from '../../../dto/krecordDTO';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Krecord } from '../../../model/krecord';
import { KnowledgeService } from '../../../service/knowledge.service';
import { DomSanitizer } from '@angular/platform-browser';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-logro-listado',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor],
  templateUrl: './logro-listado.component.html',
  styleUrl: './logro-listado.component.css'
})
export class LogroListadoComponent {

  //Variables
  id!: number;
  krec!: Krecord;
  regkrec: Krecord = new Krecord();
  //routeSub!: Subscription;
  operacion: string = 'LISTADO MONITOREO DE INCIDENCIAS';
  lstKrecord: Krecord[] = [];

  //variable para lista de dto registro de conocimiento
  lstKrecordDTO: KrecordDTO[] = [];

//Constructor
    constructor(
      private krecordService: KnowledgeService,
      private _route: ActivatedRoute,
      private sanitization: DomSanitizer,
      private _snackBar: MatSnackBar,
      private dialog: MatDialog
    ) { }
  
ngOnInit(): void {
   
    this.krecordService.getMessageChange().subscribe((data) =>
      this._snackBar.open(data, 'INFO', {
        duration: 2000,
        horizontalPosition: 'right',
        verticalPosition: 'bottom',
      })
    );

    this.CargarTableDTO();
  }

  displayedColumns: string[] = ['Fecha','Ticket', 'Issue', 'Titulo', 'Sistema', 'Categoria', 'Responsable', 'Estado'];
  dataSource = new MatTableDataSource<KrecordDTO>();
  
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

    //Enlazamos el filtro con el datasource, de acuerdo al dato ingresado.
  /*applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }*/


CargarTableDTO() {
    this.lstKrecordDTO = [];
    this.krecordService.listadoTicketsLogros().subscribe((data) => {
      //console.log(data);
      data.forEach((kr) => {
        let krdto: KrecordDTO = new KrecordDTO();
        krdto.objkrecord = kr;
        krdto.idKrecord = kr.idKrecord;
        krdto.fechaReg = kr.fechaReg;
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

  checkChildren(): boolean {
    return this._route.children.length > 0;
  }



}
