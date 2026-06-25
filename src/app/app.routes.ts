import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './pages/layout/layout.component';
import { authGuard } from './service/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
        canActivate: [authGuard]
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent),
        canActivate: [authGuard]
      },
      {
        path: 'cats',
        loadComponent: () => import('./pages/cats/cats.component').then(m => m.CatsComponent),
        canActivate: [authGuard]
      },
      {
        path: 'cats/add',
        loadComponent: () => import('./pages/cat-add/cat-add.component').then(m => m.CatAddComponent),
        canActivate: [authGuard]
      },
      {
        path: 'cats/edit/:id',
        loadComponent: () => import('./pages/cat-edit/cat-edit.component').then(m => m.CatEditComponent),
        canActivate: [authGuard]
      },
      {
        path: 'adoption-requests',
        loadComponent: () => import('./pages/adoption-requests/adoption-requests.component').then(m => m.AdoptionRequestsComponent),
        canActivate: [authGuard]
      },
      {
        path: 'breeds',
        loadComponent: () => import('./pages/breed-explorer/breed-explorer.component').then(m => m.BreedExplorerComponent),
        canActivate: [authGuard]
      }
    ],
  },
];
