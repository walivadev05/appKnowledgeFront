import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Kpicture } from '../../../model/kpicture';
import { KnowledgeService } from '../../../service/knowledge.service';
import { DomSanitizer } from '@angular/platform-browser';
import { Krecord } from '../../../model/krecord';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Sistema } from '../../../model/sistema';
import { SistemaService } from '../../../service/sistema.service';
import { Observable, switchMap } from 'rxjs';
import { Categoria } from '../../../model/categoria';
import { CategoriaService } from '../../../service/categoria.service';
import { ParametroService } from '../../../service/parametro.service';
import { Parametro } from '../../../model/parametro';
import { RConsulta } from '../../../model/rConsulta';
import { MatDialog } from '@angular/material/dialog';
import { SistemaVerComponent } from '../../sistema/sistema-ver/sistema-ver.component';
import { SistemaEdicionComponent } from '../../sistema/sistema-edicion/sistema-edicion.component';
import { CategoriaVerComponent } from '../../categoria/categoria-ver/categoria-ver.component';
import { CategoriaEdicionComponent } from '../../categoria/categoria-edicion/categoria-edicion.component';
import { ParametroVerComponent } from '../../parametro/parametro-ver/parametro-ver.component';
import { ParametroEdicionComponent } from '../../parametro/parametro-edicion/parametro-edicion.component';
import { DialogRef } from '@angular/cdk/dialog';
import { ArchivoKrecord } from '../../../model/archivoKrecord';
import { archivosDTO } from '../../../dto/archivosDTO';
import moment from 'moment';


@Component({
  selector: 'app-knowledge-edicion',
  standalone: true,
  imports: [MaterialModule, RouterLink, NgIf, NgFor],
  templateUrl: './knowledge-edicion.component.html',
  styleUrl: './knowledge-edicion.component.css',
})
export class KnowledgeEdicionComponent implements OnInit {
  //  loading: boolean = false;
  form: FormGroup;
  id: number;
  isEdit: boolean;
  operacion: string = 'REGISTRAR KNOWLEDGE';
  url?: string;

  selectedFiles: FileList;
  currentFileUpload: File;

  labelFile: string;
  imagenData: any;
  imagenEstado: boolean = false;

  public archivos: any = [];
  public previsualizar: string;

  //intancia de registro de conocimiento
  objkrec: Krecord = new Krecord();

  //para cargar combo de sistemas
  tipoSis: Sistema[] = [];
  selectedtipoSistema: number;

  //para cargar combo de categoria
  tipoCat: Categoria[] = [];
  selectedCategoria: number;

  //para cargar combo de parametro
  tipoPar: Parametro[] = [];
  selectedParametro: number;

  //para cargar combo de parametro de responsable
  tipoRes: Parametro[] = [];
  selectedresponsable: number;

  //para cargar combo de parametro de estado
  tipoEst: Parametro[] = [];
  selectedestado: number;

  //cargar archivo servidor local
  labelFile2: string;
  labelFile3: string;
  selectedFiles2: FileList;
  listadoArchivos: archivosDTO[] = [];
  fileInfos: Observable<any>;

  //fecha
  minDate: Date = new Date();

  opcMonitoreo = false;

  constructor(
    private fb: FormBuilder,
    private _KrecordService: KnowledgeService,
    private sistemaService: SistemaService,
    private categoriaService: CategoriaService,
    private parametroService: ParametroService,
    private _snackBar: MatSnackBar,
    private _router: Router,
    private _aRoute: ActivatedRoute,
    private sanitization: DomSanitizer,
    private dialog: MatDialog,
    private dialog1: MatDialog
  ) {


  }

  ngOnInit(): void {

    this.form = new FormGroup({
      idKrecord: new FormControl(0),
      ticket: new FormControl(''),
      sistema: new FormControl(''),
      categoria: new FormControl(''),
      titleError: new FormControl(''),
      description: new FormControl(''),
      des_solucion: new FormControl(''),
      titulo: new FormControl(''),
      prevquery: new FormControl(''),
      primquery: new FormControl(''),
      parametro: new FormControl(''),
      responsable: new FormControl(''),
      estado: new FormControl(''),
      nomImagen: new FormControl(''),
      issue: new FormControl(''),
      idConsulta: new FormControl(''),
      // Imagen: new FormControl(''),
      nomArchivo: new FormControl(''),
      //check_seg: new FormControl(''),
      fechaReg: new FormControl(new Date()),
    });

    this.cargarCombos();
    this._aRoute.params.subscribe((data) => {
      this.id = data['id'];
      this.isEdit = data['id'] != null;
      this.initForm();
    });
  }


  cargarCombos() {
    //cargar combo de sistemas
    //this.sistemaService.findAll().subscribe((data) => (this.tipoSis = data));
    this.sistemaService.listarSistemasActivas().subscribe((data) => (this.tipoSis = data));
    //cargar combo de categorias
    //this.categoriaService.findAll().subscribe((data) => (this.tipoCat = data));
    this.categoriaService.listarCategoriaActivas().subscribe((data) => (this.tipoCat = data));
    //cargar combo de parametro de BD
    this.parametroService
      .ParametroPorPrefijo(1)
      .subscribe((data) => (this.tipoPar = data));
    //cargar combo de parametro responsable
    this.parametroService.ParametroPorPrefijo(3).subscribe((data) => (this.tipoRes = data));
    //cargar combo de parametro estado
    this.parametroService.ParametroPorPrefijo(2).subscribe((data) => (this.tipoEst = data));
  }

  initForm() {
    //console.log(this.id)
    if (this.isEdit) {
      this.operacion = 'Editar Knowledge';
      //this.form.controls['nomImagen'].disable()   //DESHABILITAR CONTROL EN FORMULARIO

      this._KrecordService.findById(this.id).subscribe((data) => {
        // console.log(data);
        this.form = new FormGroup({
          idKrecord: new FormControl(data.idKrecord),
          ticket: new FormControl(data.ticket),
          titleError: new FormControl(data.titleError),
          description: new FormControl(data.description),
          des_solucion: new FormControl(data.des_solucion),
          //carga de combo
          sistema: new FormControl(data.sistem),
          categoria: new FormControl(data.categoria),
          parametro: new FormControl(data.parametro),
          responsable: new FormControl(data.responsable),
          estado: new FormControl(data.estado),

          issue: new FormControl(data.issue),
          //picture y archivo
          // nomImagen: new FormControl(data.listKpicture[0].filename),
          //Imagen: new FormControl(data.listKpicture[0]),
          nomArchivo: new FormControl(data.nombreArchivo),

          idConsulta: new FormControl(data.rconsulta.idConsulta),
          titulo: new FormControl(data.rconsulta.titulo),
          prevquery: new FormControl(data.rconsulta.prevquery),
          primquery: new FormControl(data.rconsulta.primquery),

        });
        this.selectedtipoSistema = data.sistem.idSistema;
        this.selectedCategoria = data.categoria.idCategoria;
        this.selectedParametro = data.parametro.idParametro;
        this.selectedresponsable = data.responsable.idParametro;
        this.selectedestado = data.estado.idParametro;
        this.opcMonitoreo = data.check_seg;
      });
    }
  }

  operate() {
    this.objkrec.idKrecord = this.form.value['idKrecord'];
    this.objkrec.ticket = this.form.value['ticket'];
    this.objkrec.titleError = this.form.value['titleError'].toUpperCase();
    this.objkrec.description = this.form.value['description'].toUpperCase();
    this.objkrec.des_solucion = this.form.value['des_solucion'].toUpperCase();
    this.objkrec.issue = this.form.value['issue'];
    this.objkrec.fechaReg = moment(this.form.value['fechaReg']).format('YYYY-MM-DDTHH:mm:ss');
    //tabla foranea manytoone RConsulta
    let rcons = new RConsulta();
    rcons.idConsulta = this.form.value['idConsulta'];
    rcons.titulo = this.form.value['titulo'].toUpperCase();;
    rcons.prevquery = this.form.value['prevquery'];
    rcons.primquery = this.form.value['primquery'];
    rcons.estadoreg = true;
    rcons.parametro = this.objkrec.parametro;
    this.objkrec.rconsulta = rcons;

    this.objkrec.check_seg = this.opcMonitoreo;
    this.objkrec.chk_solucionado = false;
    //console.log(this.objkrec.check_seg);
    this.objkrec.estado = this.objkrec.estado;
    this.objkrec.responsable = this.objkrec.responsable;
    this.objkrec.estadoreg = true;

    if (this.objkrec != null && this.objkrec.idKrecord > 0) {
      //UPDATE
      //console.log(this.objkrec);
      this._KrecordService.update(this.objkrec.idKrecord, this.objkrec)
/*       .actualizarKnowledge(this.objkrec.idKrecord,this.objkrec,this.listadoArchivos)
 */      .pipe(
        switchMap(() => {
          return this._KrecordService.findAll();
        })
      )
        .subscribe((data) => {
          this._KrecordService.setKnowledgeChange(data);
          this._KrecordService.setMessageChange('REG CONOCIMIENTO ACTUALIZADO');
        });
    } else {
      // console.log(knowledge);
      // this.agregarknowledge(this.objkrec);

      let par_estado = new Parametro();
      par_estado.idParametro = 9
      par_estado.correlativo = 1
      par_estado.prefijo = 2

      this.objkrec.estado = par_estado

      this._KrecordService
        .guardarKnowledge(
          this.objkrec, this.listadoArchivos
          /*    this.selectedFiles.item(0)!,
             this.selectedFiles2.item(0)! */
        )
        .pipe(
          switchMap(() => {
            return this._KrecordService.findAll();
          })
        )
        .subscribe((data) => {
          this._KrecordService.setKnowledgeChange(data);
          this._KrecordService.setMessageChange('CONOCIMIENTO REGISTRADO');
        });
    }
    this._router.navigate(['/pages/knowledge']);
  }

  convertir(data: any) {
    let reader = new FileReader();
    reader.readAsDataURL(data);
    reader.onloadend = () => {
      let x = reader.result;
      console.log('conver');
      this.setear(x);
    };
  }

  setear(x: any) {
    console.log('saniti');
    this.imagenData = this.sanitization.bypassSecurityTrustResourceUrl(x);
  }

  /////////////LOGICA DE SELECCION DE ITEM DE COMBO//////////////////

  selectSistema(id: any) {
    if (id != undefined) {
      this.objkrec.sistem = this.tipoSis.find((sist) => sist.idSistema === id)!;
      //console.log(this.objCliente.tipodocumento);
    }
    /*
    if (id != null){
     this.parametroService.findById(id).subscribe(data =>{
        console.log(id);
        console.log(data);
        this.objCliente.tipodocumento = data;
      });
  
    }*/
  }

  selectcat(id: any) {
    if (id != undefined) {
      this.objkrec.categoria = this.tipoCat.find(
        (cat) => cat.idCategoria === id
      )!;
      //console.log(this.objCliente.tipodocumento);
    }
    
  }

  selectpar(id: any) {
    if (id != undefined) {
      this.objkrec.parametro = this.tipoPar.find(
        (par) => par.idParametro === id
      )!;
      //console.log(this.objCliente.tipodocumento);
    }
    
  }

  selectResponsable(id: any) {
    //console.log(id)
    if (id != undefined) {
      this.objkrec.responsable = this.tipoRes.find(
        (res) => res.idParametro === id
      )!;
      //console.log(this.objCliente.tipodocumento);
    }

  }

  selectedEstado(id: any) {
    //console.log(id)
    if (id != undefined) {
      this.objkrec.estado = this.tipoEst.find(
        (res) => res.idParametro === id
      )!;
      //console.log(this.objCliente.tipodocumento);
    }

  }

  /////////////Logica de carga imagenes//////////////////

  selectFile(e: any) {
    //console.log(e.target.files);
    this.labelFile = e.target.files[0].name;
    this.objkrec.nombreArchivo = e.target.files[0].name;
    //this.selectedFiles = e.target.files;
    const archivoCap = e.target.files[0];

    //cargamos la imagen principal del error al array de archivos.
    let objarch = new archivosDTO();
    objarch.index = 1;
    objarch.tipo = 1;
    objarch.nombre = e.target.files[0].name;
    objarch.file = e.target.files[0];
    this.listadoArchivos.push(objarch);

    this.extraerBase64(archivoCap).then((imagen: any) => {
      //console.log(imagen.base);
      this.previsualizar = imagen.base;
    });
    // console.log(this.KImagen);
    //console.log(archivoCap);
    this.archivos.push(archivoCap);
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

  /////////////Logica de cargar archivos//////////////////
  selectFile2(e: any) {
    //console.log(e.target.files);
    //this.listadoArchivos = e.target.files;
    //console.log(this.listadoArchivos);

    //cargamos los archivos adjuntos al array de archivos.
    for (let i = 0; i < e.target.files.length; i++) {
      let objarch = new archivosDTO();

      objarch.index = i + 1;
      objarch.tipo = 2;
      objarch.nombre = e.target.files[i].name;
      objarch.file = e.target.files[i];
      this.listadoArchivos.push(objarch);
    }

    this.selectedFiles2 = e.target.files[0];
    //this.fileInfos = this.selectFile2
    //this.labelFile3 = e.target.files[0].name;
  }

  deleteArchivos(index: number) {
    this.listadoArchivos.splice(index, 1);
  }

  registrarDialogSistema(opcion: number, sistema?: Sistema) {
    if (opcion != 0) {
      const dialogRef = this.dialog.open(SistemaVerComponent, {
        width: '800px',
        data: sistema,
        disableClose: true,
      });
    } else {
      const dialogRef = this.dialog.open(SistemaEdicionComponent, {
        width: '800px',
        data: sistema,
        disableClose: true,
      });
      dialogRef.afterClosed().subscribe({
        next: (val) => {
          if (val) {
            this.cargarCombos();
          }
        },
      });
    }
  }

  registrarDialogCategoria(opcion: number, categoria?: Categoria) {
    if (opcion != 0) {
      const dialogRef = this.dialog1.open(CategoriaVerComponent, {
        width: '800px',
        data: categoria,
        disableClose: true,
      });
    } else {
      const dialogRef = this.dialog1.open(CategoriaEdicionComponent, {
        width: '800px',
        data: categoria,
        disableClose: true,
      });
      dialogRef.afterClosed().subscribe({
        next: (val) => {
          if (val) {
            this.cargarCombos();
          }
        },
      });
    }
  }

  registrarDialogParametro(opcion: number, parametro?: Parametro) {
    if (opcion != 0) {
      this.dialog.open(ParametroVerComponent, {
        width: '800px',
        data: parametro,
        disableClose: true,
      });
    } else {
      this.dialog.open(ParametroEdicionComponent, {
        width: '800px',
        data: parametro,
        disableClose: true,
      });
    }
  }

  actualizarMonitoreo() {

    if (this.opcMonitoreo) {
      this.opcMonitoreo = false;
    } else {
      this.opcMonitoreo = true;
    }
    //console.log(this.opcMonitoreo);
   
  }
}
