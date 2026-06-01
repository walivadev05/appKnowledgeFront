import { Component } from '@angular/core';
import { MaterialModule } from '../../material/material.module';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LoginService } from '../../service/login.service';
import { MenuService } from '../../service/menu.service';
import { Menu } from '../../model/menu';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [ MaterialModule,RouterOutlet, RouterLink, RouterLinkActive,NgIf,NgFor],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  menus: Menu[];

  constructor(
    private loginService: LoginService,
    private menuService: MenuService
  ) {}

  ngOnInit(): void {
     this.menuService.getMenuChange().subscribe((data) => {
      this.menus = data;
    }); 
  }

  logout() {
    this.loginService.logout();
  }
} 
