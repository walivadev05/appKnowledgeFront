import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DialogRef } from '@angular/cdk/dialog';
import { MaterialModule } from '../../../material/material.module';

@Component({
  selector: 'app-visor',
  standalone: true,
  imports: [MaterialModule],
  templateUrl: './visor.component.html',
  styleUrl: './visor.component.css',
})
export class VisorComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { url: string },
  public dialogRef: MatDialogRef<VisorComponent>,
) {}

  cerrar() {
    this.dialogRef.close();
  }
}
