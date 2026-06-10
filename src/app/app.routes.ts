import { Routes } from '@angular/router';
import { Acceuil } from './acceuil/acceuil';
import { Auth } from './public/auth/auth';
import { Register } from './public/register/register';
import { Dashboard } from './admin/dashboard/dashboard';
import { PatientComponent } from './admin/patient/patient';
import { MedecinComponent } from './admin/medecin/medecin';
import { AdminLayout } from './admin/layout/admin-layout';

export const routes: Routes = [
  { path: '', redirectTo: 'acceuil', pathMatch: 'full' },
  { path: 'acceuil', component: Acceuil },
  { path: 'login', component: Auth },
  { path: 'register', component: Register },
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'medecin', component: MedecinComponent },
      { path: 'patients', component: PatientComponent }
    ]
  },
  { path: '**', redirectTo: 'acceuil' }
];
