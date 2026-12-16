import { Routes } from '@angular/router';
import { ArtList } from './features/arts/pages/art-list/art-list';
import { ArtForm } from './features/arts/pages/art-form/art-form';
import { ArtDetails } from './features/arts/pages/art-details/art-details';
import { RegisterComponent } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';
import { authGuard } from './core/auth/auth-guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'arts',
        pathMatch: 'full'
    },
    {
        path: 'arts',
        component: ArtList
    },
    {
        path: 'arts/new',
        component: ArtForm, canActivate: [authGuard]

    },
    {
        path: 'arts/:id',
        component: ArtDetails
    },
    {
        path: 'arts/:id/edit',
        component: ArtForm, canActivate: [authGuard]
    },
    {
        path: 'register',
        component: RegisterComponent
    },
    {
        path: 'login',
        component: LoginComponent
    }

];
