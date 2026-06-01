import { Component, Inject, OnInit } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormControl, FormGroup } from '@angular/forms';
import { RConsulta } from '../../../model/rConsulta';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { RconsultaService } from '../../../service/rconsulta.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Parametro } from '../../../model/parametro';

@Component({
  selector: 'app-rconsulta-ver',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor, NgIf],
  templateUrl: './rconsulta-ver.component.html',
  styleUrl: './rconsulta-ver.component.css',
})
export class RconsultaVerComponent implements OnInit {
  form: FormGroup;
  rcons: RConsulta;
  operacion: string = 'VER QUERY';
  objRCons: RConsulta = new RConsulta();

  constructor(
    @Inject(MAT_DIALOG_DATA) private data: RConsulta,
    private _dialogRef: MatDialogRef<RconsultaVerComponent>,
    private rconsService: RconsultaService,
    private _snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.rcons = { ...this.data };
    this.form = new FormGroup({
      idquery: new FormControl(0),
      titulo: new FormControl(''),
      prevquery: new FormControl(''),
      primquery: new FormControl(''),
      estadoreg: new FormControl(0),
      parametro: new FormControl(''),
    });

    this.initForm();
  }

  initForm() {
    if (this.rcons != null && this.rcons.idConsulta > 0) {
      this.form = new FormGroup({
        idConsulta: new FormControl({value: this.rcons.idConsulta,disabled: true}),
        titulo: new FormControl({ value: this.rcons.titulo, disabled: true }),
        prevquery: new FormControl({value: this.rcons.prevquery,disabled: true}),
        primquery: new FormControl({value: this.rcons.primquery,disabled: true}),
        estadoreg: new FormControl({value: this.rcons.estadoreg,disabled: true}),
        parametro: new FormControl({value: this.rcons.parametro.titulo,disabled: true}),
      });
    }
  }

  close() {
    this._dialogRef.close();
  }
  //Para evitar el forms.control en el html
  get f() {
    return this.form.controls;
  }

  
}
