import { Component } from '@angular/core';

@Component({
  selector: 'app-parametro-edicion',
  standalone: true,
  imports: [],
  templateUrl: './parametro-edicion.component.html',
  styleUrl: './parametro-edicion.component.css'
})
export class ParametroEdicionComponent {
/*
  form: FormGroup;
  cate: Categoria;
  operacion: string = 'REGISTRAR CATEGORIA';
  objCat: Categoria = new Categoria();



  constructor(
    @Inject(MAT_DIALOG_DATA) private data: Categoria,
    private _dialogRef: MatDialogRef<CategoriaEdicionComponent>,
    private cateService: CategoriaService,
    private _snackBar: MatSnackBar
  ) { }


  ngOnInit(): void {
    this.cate = { ...this.data };
    this.form = new FormGroup({
      idCategoria: new FormControl(0),
      description: new FormControl(''),
    });
    this.initForm();

  }


  initForm() {

    if (this.cate != null && this.cate.idCategoria > 0) {
      this.operacion = 'EDITAR QUERY';
      this.form = new FormGroup({
        idCategoria: new FormControl(this.cate.idCategoria),
        description: new FormControl(this.cate.description),      
      });
    } 

  } 

  operate() {
    if (this.form.invalid) {
      this._snackBar.open('FORM IS INVALID', 'INFO', { duration: 2000 });
      return;
    }

    this.objCat.idCategoria = this.form.value['idCategoria'];
    this.objCat.description = this.form.value['description'];

    if (this.objCat != null && this.objCat.idCategoria > 0) {
     
      this.cateService
        .update( this.objCat.idCategoria, this.objCat)
        .pipe(switchMap(() => this.cateService.listarCategoriaActivas()))
        .subscribe((data) => {
          this.cateService.setCategoriaChange(data);
          this.cateService.setMessageChange('NRO DE CATEGORIA ACTUALIZADO!');
        }); 
      
    } else {      
      this.objCat.estadoreg = true;
      this.cateService.save( this.objCat)
        .pipe(
          switchMap(() => {
            return this.cateService.findAll();
          })
        )
        .subscribe((data) => {
          this.cateService.setCategoriaChange(data);
          this.cateService.setMessageChange('NRO DE CATEGORIA REGISTRADO!');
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
*/
}
