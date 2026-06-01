import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { RConsulta } from '../../../model/rConsulta';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { RconsultaService } from '../../../service/rconsulta.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { switchMap } from 'rxjs';
import { MaterialModule } from '../../../material/material.module';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { Parametro } from '../../../model/parametro';
import { ParametroService } from '../../../service/parametro.service';

@Component({
  selector: 'app-rconsulta-edicion',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor, NgIf],
  templateUrl: './rconsulta-edicion.component.html',
  styleUrl: './rconsulta-edicion.component.css',
})
export class RconsultaEdicionComponent implements OnInit {
  form: FormGroup;
  rcons: RConsulta;
  isEdit: boolean = true;
  operacion: string = 'REGISTRAR QUERY';
  objRCons: RConsulta = new RConsulta();

  //para cargar combo de parametro
  tipoPar: Parametro[] = [];
  selectedParametro: number;
  selectedTipoPar: Number;
  param: Parametro

  constructor(
    @Inject(MAT_DIALOG_DATA) private data: RConsulta,
    private _dialogRef: MatDialogRef<RconsultaEdicionComponent>,
    private rconsService: RconsultaService,
    private _snackBar: MatSnackBar,
    private parametroService: ParametroService
  ) {}

  ngOnInit(): void {
    //this.isEdit=true;
    this.rcons = { ...this.data };
    this.form = new FormGroup({
      idConsulta: new FormControl(0),
      titulo: new FormControl(''),
      prevquery: new FormControl(''),
      primquery: new FormControl(''),
      estadoreg: new FormControl(0),
      parametro: new FormControl(''),
    });
    this.cargarCombos();
    this.initForm();
  }

  cargarCombos() {
    //cargar combo de parametro
    this.parametroService.ParametroPorPrefijo(1).subscribe((data) => {
      this.tipoPar = data;
    });
  }

  initForm() {
    //this.isEdit = false;
    if (this.rcons != null && this.rcons.idConsulta > 0) {
      this.operacion = 'EDITAR QUERY';
      this.form = new FormGroup({
        idConsulta: new FormControl(this.rcons.idConsulta),
        titulo: new FormControl(this.rcons.titulo),
        prevquery: new FormControl(this.rcons.prevquery),
        primquery: new FormControl(this.rcons.primquery),
        estadoreg: new FormControl(this.rcons.estadoreg),
        parametro: new FormControl(this.rcons.parametro),
      });
      this.selectedTipoPar = this.rcons.parametro.idParametro;
    }
  }


  selectpar(id: any) {
    if (id != undefined) {
      this.parametroService.findById(id).subscribe((data) => {
        this.objRCons.parametro = data
      });
    }
  }

  operate() {
    if (this.form.invalid) {
      this._snackBar.open('FORM IS INVALID', 'INFO', { duration: 2000 });
      return;
    }
    this.objRCons.idConsulta = this.form.value['idConsulta'];
    this.objRCons.titulo = this.form.value['titulo'];
    this.objRCons.prevquery = this.form.value['prevquery'];
    this.objRCons.primquery = this.form.value['primquery'];
    this.objRCons.estadoreg = this.form.value['estadoreg'];

    if (this.objRCons != null && this.objRCons.idConsulta > 0) {
      this.rconsService
        .update(this.objRCons.idConsulta, this.objRCons)
        .pipe(switchMap(() => this.rconsService.listaRConsultaActivas()))
        .subscribe((data) => {
          this.rconsService.setrConsultaChange(data);
          this.rconsService.setMessageChange('NRO DE CONSULTA ACTUALIZADO!');
        });
    } else {
      this.objRCons.estadoreg = true;
      this.rconsService
        .save(this.objRCons)
        .pipe(
          switchMap(() => {
            return this.rconsService.findAll();
          })
        )
        .subscribe((data) => {
          this.rconsService.setrConsultaChange(data);
          this.rconsService.setMessageChange('NRO DE CONSULTA REGISTRADO!');
        });
    }
    this.close();
  }

  close() {
    this._dialogRef.close();
  }
  //Para evitar el forms.control en el html
  get f() {
    return this.form.controls;
  }

  
}
