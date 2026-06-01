import { Component, OnInit,signal } from '@angular/core';
import { MaterialModule } from '../../material/material.module';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import { LoginService } from '../../service/login.service';
import { environment } from '../../../environments/environment.development';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MaterialModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  form: FormGroup;
  //imagen:string
  message: string;
  error: string;
  hide = signal(true);
  
  constructor(
    private loginService: LoginService,
    private router: Router){    
  }

  ngOnInit(): void {
    //this.imagen = "assets/fondologin.jpg" 
    this.form = new FormGroup({
      usuario: new FormControl(''),
      password: new FormControl(''),
    });
  }
 
  /* this.objkrec.titleError = this.form.value['titleError'].toUpperCase(); */
  
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  login(){
    this.loginService.login(this.form.value['usuario'], this.form.value['password']).subscribe(data => {
      sessionStorage.setItem(environment.TOKEN_NAME, data.jwtToken)
      this.router.navigate(['pages/dashboard']);
    });
  }

/* ngAfterViewInit(){
    (window as any).initialize();
  } 
 */
}
