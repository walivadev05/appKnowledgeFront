import { Component, Inject, OnInit } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormControl, FormGroup } from '@angular/forms';
import { Krecord } from '../../../model/krecord';
import { KrecordDTO } from '../../../dto/krecordDTO';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { KnowledgeService } from '../../../service/knowledge.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-knowledge-ver',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor, NgIf],
  templateUrl: './knowledge-ver.component.html',
  styleUrl: './knowledge-ver.component.css'
})
export class KnowledgeVerComponent implements OnInit {

  form: FormGroup;
  kr: Krecord;
  operacion: string = 'DETALLE DE INCIDENCIA';
  // objkr: Krecord = new Krecord();

  constructor(
    @Inject(MAT_DIALOG_DATA) private data: Krecord,
    private _dialogRef: MatDialogRef<KnowledgeVerComponent>,
    // private rconsService: KnowledgeService,
    private _snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    console.log(this.data);
    this.kr = { ...this.data };
    this.form = new FormGroup({
      idKrecord: new FormControl(0),
      titleError: new FormControl(''),
      parametro: new FormControl(''),
      prevquery: new FormControl(''),
      primquery: new FormControl(''),
      // estadoreg: new FormControl(0),
      
    });

    this.initForm();
  }

  initForm() {
    if (this.kr != null && this.kr.idKrecord > 0) {
      this.form = new FormGroup({
        idKrecord: new FormControl({ value: this.kr.idKrecord, disabled: true }),
        titleError: new FormControl({ value: this.kr.titleError, disabled: true }),
           parametro: new FormControl({value: this.kr.parametro.titulo,disabled: true}),
        prevquery: new FormControl({value: this.kr.rconsulta.prevquery,disabled: true}),
        primquery: new FormControl({value: this.kr.rconsulta.primquery,disabled: true}),
        // estadoreg: new FormControl({value: this.kr.estadoreg,disabled: true}),
      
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
