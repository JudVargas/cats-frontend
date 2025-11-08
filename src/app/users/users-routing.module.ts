import { Component, NgModule } from "@angular/core";
import { UserListComponent } from "./components/user-list/user-list.component";
import { RouterModule, Routes } from "@angular/router";
import { UserFormComponent } from "./components/user-form/user-form.component";
import { RoleGuard } from "../auth/guard/role.guard";
import { AuthGuard } from "../auth/guard/auth.guard";
import { UnauthorizedComponent } from "../shared/unauthorized/unauthorized.component";

const routes: Routes = [
  { path: '', component: UserListComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin','doctor'] } },
  { path: 'create', component: UserFormComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin', 'doctor'] } },
  { path: 'edit/:id', component: UserFormComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin', 'doctor'] } },
  { path: 'unauthorized', component: UnauthorizedComponent }
   
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule {}