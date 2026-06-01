import { Component, OnInit, ViewChild } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import {
  ActivatedRoute,
  Router,
  RouterLink, 
  RouterOutlet,
} from '@angular/router';
import { NgFor, NgIf } from '@angular/common'; 
import { MatSnackBar } from '@angular/material/snack-bar';
import { RconsultaService } from '../../../service/rconsulta.service';
import { MatDialog } from '@angular/material/dialog';
import { RConsulta } from '../../../model/rConsulta';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { isEmpty, switchMap } from 'rxjs';
import { RconsultaVerComponent } from '../rconsulta-ver/rconsulta-ver.component';
import { RconsultaEdicionComponent } from '../rconsulta-edicion/rconsulta-edicion.component';
import { rconsultaDTO } from '../../../dto/rconsultaDTO';

@Component({
  selector: 'app-rconsulta-listado',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor, NgIf],
  templateUrl: './rconsulta-listado.component.html',
  styleUrl: './rconsulta-listado.component.css',
})
export class RconsultaListadoComponent implements OnInit {
  mensaje: string;

  //variable para lista de dto registro de consulta
  lstRconsultaDTO: rconsultaDTO[] = [];
  rconsulta: RConsulta = new RConsulta;
  //Definicion del constructor
  constructor(
    private _snackBar: MatSnackBar,
    private rconsultaService: RconsultaService,
    private _route: ActivatedRoute,
    private _router: Router,
    private _dialog: MatDialog
  ) {}

  //Metodo que inicia al levantar el componente
  ngOnInit(): void {
    this.rconsultaService.getrConsultaChange().subscribe((data) => {
      this.CargarTableRconsulta(data);
    });

    this.rconsultaService.getMessageChange().subscribe((data) => {
      this._snackBar.open(data, 'INFO', {
        duration: 2000,
        horizontalPosition: 'right',
        verticalPosition: 'bottom',
      });
    });

    /*  this.rconsultaService.listaRConsultaActivas().subscribe(data =>{
      this.CargarTable(data);
    }) */
    this.CargarTable();
  }

  //Declaramos las columnas a mostrar en el datasource
  /*   displayedColumns: string[] = ['idConsulta', 'titulo', 'base','prevquery', 'primquery','acciones'];*/
  displayedColumns: string[] = ['idConsulta', 'titulo', 'base', 'acciones'];
  dataSource = new MatTableDataSource<rconsultaDTO>();

  //Enlazamos el ordenamiento y paginacion al datasource
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  //Enlazamos el filtro con el datasource, de acuerdo al dato ingresado.
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  CargarTable() {
    this.lstRconsultaDTO = [];
    this.rconsultaService.listaRConsultaActivas().subscribe((data) => {
      //console.log(data);
      data.forEach((rcon) => {
        //console.log(kr);
        let rconDTO: rconsultaDTO = new rconsultaDTO();
        rconDTO.idConsulta = rcon.idConsulta;
        rconDTO.titulo = rcon.titulo;
        rconDTO.prevquery = rcon.prevquery;
        rconDTO.primquery = rcon.primquery;
        rconDTO.idParametro = rcon.parametro.idParametro;
        rconDTO.des_parametro = rcon.parametro.titulo;
        rconDTO.estadoreg = rcon.estadoreg;
        this.lstRconsultaDTO.push(rconDTO);
      });
      this.dataSource = new MatTableDataSource<rconsultaDTO>(
        this.lstRconsultaDTO
      );
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.paginator._intl.itemsPerPageLabel = 'Items por pagina';
    });
  }

  CargarTableRconsulta(data: RConsulta[]) {
    this.lstRconsultaDTO = [];
    //console.log(data);
    data.forEach((rcon) => {
      //console.log(kr);
      let rconDTO: rconsultaDTO = new rconsultaDTO();
      rconDTO.idConsulta = rcon.idConsulta;
      rconDTO.titulo = rcon.titulo;
      rconDTO.prevquery = rcon.prevquery;
      rconDTO.primquery = rcon.primquery;
      rconDTO.idParametro = rcon.parametro.idParametro;
      rconDTO.des_parametro = rcon.parametro.titulo;
      rconDTO.estadoreg = rcon.estadoreg;
      this.lstRconsultaDTO.push(rconDTO);
    });
    this.dataSource = new MatTableDataSource<rconsultaDTO>(
      this.lstRconsultaDTO
    );
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.paginator._intl.itemsPerPageLabel = 'Items por pagina';
  }

  /*   CargarTable(data:RConsulta[]){
    this.dataSource = new MatTableDataSource<RConsulta>(data);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.paginator._intl.itemsPerPageLabel = 'Items por pagina'
  } */

  DeshabilitarMesa(id: number, opc: number) {
    this.mensaje = 'CONSULTA DESHABILITADA!';
    if (opc == 1) {
      this.mensaje = 'CONSULTA HABILITADA!';
    }
    this.rconsultaService
      .deshabilitarRConsulta(id, opc)
      .pipe(switchMap(() => this.rconsultaService.findAll()))
      .subscribe((data) => {
        //this.CargarTable(data);
        this.rconsultaService.setMessageChange(this.mensaje);
      });
  }
  checkChildren(): boolean {
    return this._route.children.length > 0;
  }

  openDialogRegistrar() {
    //let rcons: RConsulta = new RConsulta();
    this.rconsulta = new RConsulta(); 
    this._dialog.open(RconsultaEdicionComponent, {
      width: '600px',
      data: this.rconsulta,
      disableClose: true,
    });
  }

  openDialog(opcion: number, idConsulta?: number) {
   // console.log(idConsulta);
    this.rconsultaService.findById(idConsulta).subscribe((data) => {
      this.rconsulta = data;
      //console.log(this.rconsulta);
      if (opcion != 0) {
        this._dialog.open(RconsultaVerComponent, {
          width: '600px',
          data: this.rconsulta,
          disableClose: true,
        });
      } else {
        this._dialog.open(RconsultaEdicionComponent, {
          width: '600px',
          data: this.rconsulta,
          disableClose: true,
        });
      }
    });
  }

  openMostrarConsulta(idConsulta: number) {
    this.rconsultaService.findById(idConsulta).subscribe((data) => {
      this.rconsulta = data;
    });
  }
}
