import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material/material.module';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { NgFor } from '@angular/common';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { RconsultaService } from '../../service/rconsulta.service';
import { RConsulta } from '../../model/rConsulta';
import { rconsultaDTO } from '../../dto/rconsultaDTO';
import { ParametroService } from '../../service/parametro.service';
import { Parametro } from '../../model/parametro';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatCheckboxChange } from '@angular/material/checkbox';

@Component({
  selector: 'app-consulta-query',
  standalone: true,
  imports: [MaterialModule, RouterLink, RouterOutlet, NgFor],
  templateUrl: './consulta-query.component.html',
  styleUrl: './consulta-query.component.css',
})
export class ConsultaQueryComponent implements OnInit {
  form: FormGroup;
  lstRconsultaDTO: rconsultaDTO[] = [];
  CampQuery: Parametro[] = [];
  //Constructor
  constructor(
    private fb: FormBuilder,
    private _route: ActivatedRoute,
    private rconsultaService: RconsultaService,
    private parametroService: ParametroService,
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      filtro: new FormControl(''),
      control: new FormControl(''),
      soloActivos: new FormControl(false),
    });
    this.parametroService
      .ParametroPorPrefijo(4)
      .subscribe((data) => (this.CampQuery = data));
    //this.initForm()
  }

  buscar() {
    //console.log(this.selectedtipoSistema);
    //console.log(this.objkrec.sistem.idSistema);
    //this.form.reset();
    //console.log(this.form.value['titleError'].toUpperCase());
    const param = this.form.get('control').value;

    if (this.form.value['filtro'].toUpperCase() != null) {
      this.rconsultaService
        .busquedadQueryPorCampo(
          param.titulo,
          this.form.value['filtro'].toUpperCase(),
        )
        .subscribe((data) => {
          //console.log(data);
          this.CargarRegistroQuerys(data);
        });
    }

    // if (this.form.value['titulo'].toUpperCase() != null) {
    //   this.rconsultaService.busquedadQueryTitulo(this.form.value['titulo'].toUpperCase()).subscribe((data) => {
    //     //console.log(data);
    //     this.CargarRegistroQuerys(data);
    //   });
    // }
  }

  //relacionado con el  (optionSelected)="seleccionado($event)">
  // del control <mat-autocomplete para obtener el valor del contrl seleccionado
  seleccionado(event: MatAutocompleteSelectedEvent) {
    const item = event.option.value;
  }
  //relacionado con el [displayWith]="mostrarTitulo" del control <mat-autocomplete
  mostrarTitulo(item: any): string {
    console.log(item);
    return item ? item.descripcion : '';
  }

  CargarRegistroQuerys(data: RConsulta[]) {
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
  }

  //para obtener el dato del chekboxx
  onChangeCheck(event: MatCheckboxChange) {
    console.log(event.checked);
    //const valor = this.form.get('soloActivos')?.value;
  }

  checkChildren(): boolean {
    return this._route.children.length > 0;
  }
}
