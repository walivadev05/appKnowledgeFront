import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material/material.module';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { NgFor } from '@angular/common';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Krecord } from '../../model/krecord';
import { Kpicture } from '../../model/kpicture';
import { ArchivoKrecord } from '../../model/archivoKrecord';
import { KrecordDTO } from '../../dto/krecordDTO';
import { Nota } from '../../model/nota';
import { archivosDTO } from '../../dto/archivosDTO';
import { KnowledgeService } from '../../service/knowledge.service';
import { DomSanitizer } from '@angular/platform-browser';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { NotaService } from '../../service/nota.service';
import { ArchivoService } from '../../service/archivo.service';
import { SistemaService } from '../../service/sistema.service';
import moment from 'moment';
import { KnowledgeVerComponent } from '../knowledge/knowledge-ver/knowledge-ver.component';
import { VisorComponent } from './visor/visor.component';

@Component({
  selector: 'app-consulta',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor],
  templateUrl: './consulta.component.html',
  styleUrl: './consulta.component.css',
})
export class ConsultaComponent implements OnInit {
  form: FormGroup;
  mensaje: string;

  id!: number;
  krec!: Krecord;
  //routeSub!: Subscription;
  operacion: string = 'BUSQUEDAD DE INCIDENCIAS...';
  imagenData: any;
  idImg!: number;
  lstKpicture: Kpicture[] = [];
  lstKrecord: Krecord[] = [];

  lstArchivos: ArchivoKrecord[] = [];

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

  //Constructor
  constructor(
    private fb: FormBuilder,
    private krecordService: KnowledgeService,
    private _route: ActivatedRoute,
    private sanitization: DomSanitizer,
    private _snackBar: MatSnackBar,
    private _dialog: MatDialog,
    private notaService: NotaService,
    private archivoService: ArchivoService,
    private sistemaService: SistemaService,
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      titleError: new FormControl(''),
    });

    //this.initForm()
  }

  checkChildren(): boolean {
    return this._route.children.length > 0;
  }

  buscar() {
    //console.log(this.selectedtipoSistema);
    //console.log(this.objkrec.sistem.idSistema);
    //this.form.reset();
    //console.log(this.form.value['titleError'].toUpperCase());
    if (this.form.value['titleError'].toUpperCase() != null) {
      this.krecordService
        .busquedadTicketTitulo(this.form.value['titleError'].toUpperCase())
        .subscribe((data) => {
          //console.log(data);
          this.CargarTableDTO1(data);
        });
    }
  }

  CargarTableDTO1(data: Krecord[]) {
    this.lstKrecordDTO = [];
    data.forEach((kr) => {
      this.url = '';
      this.lstArchivos = [];
      let objarch1: ArchivoKrecord = new ArchivoKrecord();

      this.krecordService.findById(kr.idKrecord).subscribe((kr) => {
        this.url = '';
        this.lstArchivos = [];
        let krdto: KrecordDTO = new KrecordDTO();

        krdto.objkrecord = kr;
        krdto.Ticket = kr.ticket;
        krdto.Titulo = kr.titleError;
        krdto.nombreArchivo = kr.nombreArchivo;
        krdto.idKrecord = kr.idKrecord;
        krdto.idSistema = kr.sistem.idSistema;
        krdto.Sistema = kr.sistem.description;
        krdto.idCategoria = kr.categoria.idCategoria;
        krdto.Categoria = kr.categoria.description;
        krdto.idParametro = kr.parametro.correlativo;
        krdto.des_parametro = kr.parametro.titulo;
        if (kr.listArchivoKrecord[0].tipoArchivo == 1)
          krdto.url = kr.listArchivoKrecord[0].url;

        this.notaService
          .listarNotasActivasPorKrecord(kr.idKrecord)
          .subscribe((data) => {
            krdto.listaNotas = data;
          });

        krdto.lstArchivos = krdto.objkrecord.listArchivoKrecord.filter(
          (arch) => arch.estadoreg != false,
        );
        console.log(krdto);
        this.lstKrecordDTO.push(krdto);
      });
    });
  }

  openDialogVer(kr: Krecord) {
    this._dialog.open(KnowledgeVerComponent, {
      width: '900px',
      data: kr,
      disableClose: true,
    });
  }

  abrirImagen(url: string): void {
    console.log(url);
    this._dialog.open(VisorComponent, {
      data: { url },
      panelClass: 'dialog-imagen'
    });
  }
}
