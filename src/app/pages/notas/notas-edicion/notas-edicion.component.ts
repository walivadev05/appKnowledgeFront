import { Component, Inject, Input, input } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Nota } from '../../../model/nota';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { KrecordDTO } from '../../../dto/krecordDTO';
import { NotaService } from '../../../service/nota.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MaterialModule } from '../../../material/material.module';
import { ActivatedRoute,RouterLink, RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { switchMap } from 'rxjs';
import { Krecord } from '../../../model/krecord';
import moment from 'moment';

@Component({
  selector: 'app-notas-edicion',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor, NgIf],
  templateUrl: './notas-edicion.component.html',
  styleUrl: './notas-edicion.component.css',
})
export class NotasEdicionComponent {
  form: FormGroup;
  krecordDTO: KrecordDTO;
  //krecord:Krecord
  operacion: string = 'REGISTRAR NOTA';
  objNota: Nota = new Nota();

  // @Input()
  // tipoNota:number = 0

  constructor(
    @Inject(MAT_DIALOG_DATA) private data: KrecordDTO,
    private _dialogRef: MatDialogRef<NotasEdicionComponent>,
    private notaService: NotaService,
    private _snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    //console.log(this.data)
    this.krecordDTO = { ...this.data };
    this.form = new FormGroup({
      idNota: new FormControl(0),
      ticket: new FormControl(''),
      descripcion: new FormControl(''),
    });
    this.initForm();
  }

  initForm() {
    if (this.krecordDTO.Ticket != null) {
      {
        this.form = new FormGroup({
          idNota: new FormControl(0),
          ticket: new FormControl({value:this.krecordDTO.Ticket,disabled:true}),
          descripcion: new FormControl(''),
        });
      }
    }
  }
  operate() {
    if (this.form.invalid) {
      this._snackBar.open('FORM IS INVALID', 'INFO', { duration: 2000 });
      return;
    }

    this.objNota.ticket = this.krecordDTO.Ticket
    this.objNota.descripcion = this.form.value['descripcion'].toUpperCase();
    this.objNota.estadoreg = true;
    this.objNota.idKrecord = this.krecordDTO.idKrecord;
    this.objNota.tipo = this.krecordDTO.tipoNota;
    this.objNota.fechaReg =  moment(Date()).format('YYYY-MM-DDTHH:mm:ss');

    if (this.krecordDTO.Ticket != null) {
      this.notaService
        .save(this.objNota)
        .pipe(
          switchMap(() => {
            return this.notaService.findAll();
          })
        )
        .subscribe((data) => {
          this.notaService.setnotaChange(data);
          this.notaService.setMessageChange('NOTA REGISTRADA!');
        });
    }
    this.close();
  }

  close() {
    this._dialogRef.close(this.krecordDTO);
  }
  //Para evitar el forms.control en el html
  get f() {
    return this.form.controls;
  }
}
