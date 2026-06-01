import { Component, Inject } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormControl, FormGroup } from '@angular/forms';
//import { KrecordDTO } from '../../../dto/krecordDTO';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { KnowledgeService } from '../../../service/knowledge.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Parametro } from '../../../model/parametro';
import { ParametroService } from '../../../service/parametro.service';
import { switchMap, Observable } from 'rxjs';
import { Krecord } from '../../../model/krecord';

@Component({
  selector: 'app-knowledge-actualizar',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor, NgIf],
  templateUrl: './knowledge-actualizar.component.html',
  styleUrl: './knowledge-actualizar.component.css'
})
export class KnowledgeActualizarComponent {
  form: FormGroup;
  //krecordDTO: KrecordDTO;
  //krec1 = new Krecord();
  Objkrec: Krecord;
  record: Krecord;
  record1: Krecord = new Krecord;
  //objkrec: Krecord = new Krecord();
  operacion: string = 'ACTUALIZAR REGISTRO DE CONOCIMIENTO';

  //para cargar combo de estado
  tipoEst: Parametro[] = [];
  selectedEstado: number;

  //para cargar combo de responsable
  tipoRes: Parametro[] = [];
  selectedresponsable: number;

  tipoEst1: Parametro;
  tipoRes1: Parametro;

  constructor(
    @Inject(MAT_DIALOG_DATA) private data: Krecord,
    private _dialogRef: MatDialogRef<KnowledgeActualizarComponent>,
    private _krecordService: KnowledgeService,
    private _snackBar: MatSnackBar,
    private parametroService: ParametroService
  ) { }

  ngOnInit(): void {
    //console.log(this.data)
    //this.krecordDTO = { ...this.data };
    this.record = { ...this.data };
    
    this.form = new FormGroup({
      idKrecord: new FormControl(0),
      ticket: new FormControl(''),
      titleError: new FormControl(''),
      estado: new FormControl(''),
      responsable: new FormControl(''),
    });

    this.cargarCombos();
    this.initForm();
  }

  initForm() {
    if (this.record.idKrecord != null) {
      {
        this.form = new FormGroup({
          idKrecord: new FormControl(0),
          ticket: new FormControl({ value: this.record.ticket, disabled: true }),
          titleError: new FormControl({ value: this.record.titleError, disabled: true }),
          estado: new FormControl({ value: this.record.estado, disabled: false }),
          responsable: new FormControl({ value: this.record.responsable, disabled: false }),
          //estado: new FormControl(''),
          // parametro: new FormControl(this.krecordDTO.objkrecord.parametro),

        });
      }
      this.selectedEstado = this.record.estado.idParametro;
      this.selectedresponsable = this.record.responsable.idParametro;

    }
  }

  cargarCombos() {
    //cargar combo de parametro
    this.parametroService.ParametroPorPrefijo(2).subscribe((data) => (this.tipoEst = data));
    this.parametroService.ParametroPorPrefijo(3).subscribe((data) => (this.tipoRes = data));
    //this.parametroService.ParametroPorPrefijo(2).subscribe(data => this.estados = data);
  }
  operate() {
    if (this.form.invalid) {
      this._snackBar.open('FORM IS INVALID', 'INFO', { duration: 2000 });
      return;
    }
    if (this.tipoEst1 != undefined){
      this.record.estado = this.tipoEst1;
    }
    if (this.tipoRes1 != undefined){
      this.record.responsable = this.tipoRes1;
    }

    //console.log(this.objkrec);
    this._krecordService.actualizarEstadoKnowledge(this.record.idKrecord, this.record.estado.idParametro, this.record.responsable.idParametro)
      .pipe(
        switchMap(() => {
          return this._krecordService.listadoTicketsMonitoreo();
        })
      )
      .subscribe((data) => {
        this._krecordService.setKnowledgeChange(data);
        this._krecordService.setMessageChange('REG CONOCIMIENTO ACTUALIZADO');
      });
    //console.log(this.objNota);
    this.close();
  }

  close() {
    this._dialogRef.close(this.record);
  }
  //Para evitar el forms.control en el html
  get f() {
    return this.form.controls;
  }

  selectEstado(id: any) {
    //console.log(this.tipoEst)
    if (id != undefined) {
      //console.log(id)
      this.tipoEst1 = this.tipoEst.find(
        (par) => par.idParametro === id
      )!;
      //console.log(this.objCliente.tipodocumento);
    }

  }

  selectResponsable(id: any) {
    //console.log(id)
    //console.log(this.tipoRes)
    if (id != undefined) {
      this.tipoRes1 = this.tipoRes.find(
        (res) => res.idParametro === id
      )!;
      //console.log(this.objCliente.tipodocumento);
    }

  }

} 
