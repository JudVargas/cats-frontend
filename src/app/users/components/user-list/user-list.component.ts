import { Component, OnInit, ViewChild } from '@angular/core';
import { User } from '../../models/user.interface';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent  implements OnInit {

  users: User[] = [];

  displayedColumns: string[] = ['name', 'email',  'role', 'editar', 'eliminar'];

  dataSource = new MatTableDataSource<User>(this.users);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  
  constructor(private userService: UserService, private router: Router, private toastService: ToastService) { }

  ngOnInit(): void {
    this.userService.getAll().subscribe(data => this.users = data);
    console.log(this.users);
    

  }

   ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  editUser(id: number): void {
    this.router.navigate(['/users/edit', id]);
  }

  deleteUser(id: number): void {
    this.userService.delete(id).subscribe(() => {
      this.toastService.show('Usuario eliminado con éxito', 'success');
      this.users = this.users.filter(user => user.id !== id);
    });
  }
}
