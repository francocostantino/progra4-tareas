import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '',
    loadComponent: () => import('./pages/bienvenida/bienvenida')
    },
    {path: 'login',
    loadComponent: ()=> import('./pages/login/login')
    },
    {path: 'error',
    loadComponent: ()=> import('./pages/error/error')
    },
    {path: 'perfil',
    loadComponent: ()=> import('./pages/perfil/perfil')
    },
    {path : 'registro',
    loadComponent: ()=> import('./pages/registro/registro')
    }

];
