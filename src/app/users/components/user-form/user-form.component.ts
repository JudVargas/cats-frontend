import { Component, OnInit, signal } from '@angular/core';
import { Form, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from 'src/app/shared/toast.service';

/**
 * Componente para crear y editar usuarios
 * Maneja tanto la creación de nuevos usuarios como la edición de usuarios existentes
 * mediante formularios reactivos de Angular
 */
@Component({
  selector: 'app-user-form',     
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  // FormGroup que representa todo el formulario de usuario
  // Contiene todos los controles del formulario y su estado de validación
  userForm: FormGroup
  
  // Flag que indica si estamos en modo edición (true) o creación (false)
  isEditMode: boolean = false;
  
  // ID del usuario que se está editando, null si estamos creando uno nuevo
  userId: number | null = null;

  /**
   * Constructor del componente
   * Inyecta las dependencias necesarias e inicializa el formulario
   */
  constructor(
    private fb: FormBuilder,        
    private userServices: UserService,  
    private route: ActivatedRoute,  
    private router: Router,
    private toastService: ToastService          
  ) {
    // Configuración inicial del formulario con sus controles y validaciones
    this.userForm = this.fb.group({
      
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['doctor', Validators.required]
    });
  }
  /**
   * Método del ciclo de vida de Angular
   * Se ejecuta después de que Angular inicializa el componente
   * Determina si estamos editando un usuario existente o creando uno nuevo
   */
  // 
  ngOnInit(): void {
    // Obtiene el ID del usuario desde los parámetros de la ruta
    // route.snapshot.paramMap.get('id') devuelve string | null, por eso convertimos a Number
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    
    // Si userId existe y es válido (no es 0, NaN, etc.), estamos en modo edición
    // El operador !! convierte el valor a boolean: truthy values -> true, falsy values -> false
    this.isEditMode = !!this.userId;

    // Si estamos en modo edición, cargamos los datos del usuario
    if(this.isEditMode) {
      // Llamamos al servicio para obtener los datos del usuario por ID
      this.userServices.getById(this.userId).subscribe(user => {
        console.log(user);
        
        // patchValue() actualiza los valores del formulario con los datos del usuario
        // Solo actualiza los campos que coincidan con las propiedades del objeto user
        this.userForm.patchValue(user); 
      });
    }
  }

  onSubmit(): void {
    // Si el formulario no es válido, no hacemos nada
    if (this.userForm.invalid) return;

    const userData = this.userForm.value;
    
    if (this.isEditMode && this.userId) {
      console.log("estmos actualizando");
      
      // Estamos en modo edición, actualizamos el usuario existente
      this.userServices.update(this.userId, userData).subscribe(() => {

        this.toastService.show('Usuario actualizado con éxito', 'success');

        // Después de actualizar, navegamos de vuelta a la lista de usuarios
        this.router.navigate(['/users']);
        
      });
    } else {
      // Estamos en modo creación, creamos un nuevo usuario
      this.userServices.create(userData).subscribe(() => {

        this.toastService.show('Usuario creado con éxito', 'success');

        // Después de crear, navegamos de vuelta a la lista de usuarios
        this.router.navigate(['/users']);
      });
    }
  }
    
  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

}
