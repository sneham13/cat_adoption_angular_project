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
        path: 'announcements/edit/:id',
        loadComponent: ()=>import('./pages/announcement-edit/announcement-edit.component').then(m=> m.AnnouncementEditComponent) ,
        canActivate: [authGuard],
      },

      {
        path: 'announcements/add',
        loadComponent: ()=>import('./pages/announcement-add/announcement-add.component').then(m=>m.AnnouncementAddComponent) ,
        canActivate: [authGuard],
      },
      {
        path: 'announcements',
        loadComponent: ()=>import('./pages/announcements/announcements.component').then(m=>m.AnnouncementsComponent),
        canActivate: [authGuard],
      },
      { path: 'tasks', loadComponent: ()=>import('./pages/tasks/tasks.component').then(m=>m.TasksComponent),
    canActivate: [authGuard] },
    ],
  },
];
