import { Routes } from '@angular/router';
import { MyMoviesComponent } from './my-movies/my-movies.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: LoginPageComponent },
  { path: 'my-movies', component: MyMoviesComponent,canActivate: [authGuard] },
];
