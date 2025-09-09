import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../../servicios/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  auth = inject(Auth);
  username: string = '';
  password: string = '';
  seleccion: string = '';
  login() {
    this.auth.login(this.username, this.password);
  }

  onChange(seleccion: string) {
    console.log(seleccion);
    switch (seleccion) {
      case 'admin':
        this.username = 'admin@admin.com';
        this.password = '111111';
        break;
      case 'usuario':
        this.username = 'usuario@usuario.com';
        this.password = '123456';
        break;
      case 'fulanito':
        this.username = 'mail@hola.com';
        this.password = 'clave123';
        break;
    }
  }
}
