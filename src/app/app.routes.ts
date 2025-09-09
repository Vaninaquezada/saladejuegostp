import { Routes } from '@angular/router';
import { Home } from './componentes/home/home';
import { Login } from './componentes/login/login';
import { Quiensoy } from './componentes/quiensoy/quiensoy';

export const routes: Routes = [
  {
    path: '',
    component: Login,
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'quiensoy',
    component: Quiensoy,
  },
];
