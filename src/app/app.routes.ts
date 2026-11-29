import { Routes } from '@angular/router';
import { Herramientas } from './views/herramientas/herramientas';
import { Login } from './views/login/login';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'herramientas', component: Herramientas, canActivate: [authGuard] },
  { path: '', redirectTo: 'herramientas', pathMatch: 'full' }
];