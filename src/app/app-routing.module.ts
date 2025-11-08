import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './auth/guard/auth.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RegisterComponent } from './auth/register/register.component';
import { RoleGuard } from './auth/guard/role.guard';
import { UnauthorizedComponent } from './shared/unauthorized/unauthorized.component';
import { DoctorPanelComponent } from './doctor-panel/doctor-panel.component';
import { UserListComponent } from './users/components/user-list/user-list.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] } },
      { path: 'doctor-panel', component: DoctorPanelComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['doctor'] } },
      { path: 'users', loadChildren: () => import('./users/users.module').then(m => m.UsersModule) },

    ]
  },
  { path: '**', redirectTo: '/login' },
  
  { path: 'unauthorized', component: UnauthorizedComponent }
   
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
