import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { LoginPageComponent } from './features/auth/pages/login-page/login-page.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginPageComponent },
    { path: '', component: HomeComponent, canActivate: [authGuard] },
    { path: '**', redirectTo: 'login' }
];