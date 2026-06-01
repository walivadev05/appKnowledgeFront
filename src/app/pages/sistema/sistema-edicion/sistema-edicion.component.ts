import { Component, Inject } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormControl, FormGroup } from '@angular/forms';
import { Sistema } from '../../../model/sistema';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SistemaService } from '../../../service/sistema.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-sistema-edicion',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor, NgIf],
  templateUrl: './sistema-edicion.component.html',
  styleUrl: './sistema-edicion.component.css'
})
export class SistemaEdicionComponent {
  form: FormGroup;
  sist: Sistema;
  operacion: string = 'REGISTRAR SISTEMA';
  objSist: Sistema = new Sistema();



  constructor(
    @Inject(MAT_DIALOG_DATA) private data: Sistema,
    private _dialogRef: MatDialogRef<SistemaEdicionComponent>,
    private sistService: SistemaService,
    private _snackBar: MatSnackBar
  ) { }


  ngOnInit(): void {
    this.sist = { ...this.data };
    this.form = new FormGroup({
      idSistema: new FormControl(0),
      description: new FormControl(''),
    });
    this.initForm();

  }


  initForm() {

    if (this.sist != null && this.sist.idSistema > 0) {
      this.operacion = 'EDITAR QUERY';
      this.form = new FormGroup({
        idSistema: new FormControl(this.sist.idSistema),
        description: new FormControl(this.sist.description),      
      });
    } 

  } 

  operate() {
    if (this.form.invalid) {
      this._snackBar.open('FORM IS INVALID', 'INFO', { duration: 2000 });
      return;
    }

    this.objSist.idSistema = this.form.value['idSistema'];
    this.objSist.description = this.form.value['description'];
    
    if (this.objSist != null && this.objSist.idSistema > 0) {
     
      this.sistService
        .update(this.objSist.idSistema, this.objSist)
        .pipe(switchMap(() => this.sistService.listarSistemasActivas()))
        .subscribe((data) => {
          this.sistService.setSistemaChange(data);
          this.sistService.setMessageChange('NRO DE SISTEMA ACTUALIZADO!');
        }); 
      
    } else {      
      
      this.sistService.save(this.objSist)
        .pipe(
          switchMap(() => {
            return this.sistService.findAll();
          })
        )
        .subscribe((data) => {
          this.sistService.setSistemaChange(data);
          this.sistService.setMessageChange('NRO DE SISTEMA REGISTRADO!');
        });
       
    }
    this.close();
  }

  close() {
    this._dialogRef.close(true);
  }
  //Para evitar el forms.control en el html
  get f() {
    return this.form.controls;
  }

}
