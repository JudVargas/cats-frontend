import { ApplicationRef, ComponentFactoryResolver, ComponentRef, createComponent, EnvironmentInjector, Injectable, Injector } from '@angular/core';
import { ToastComponent } from './toast/toast.component';
import { createCustomElement } from '@angular/elements';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  constructor(private injector: EnvironmentInjector, private appref: ApplicationRef) {}

    show(message: string, type: 'success' | 'error' = 'success') {

    // Convierte el componente en un elemento HTML personalizado
    const toastElement = createComponent(ToastComponent, { environmentInjector: this.injector });

    // Asigna los valores de los inputs del componente
    toastElement.instance.message = message;
    toastElement.instance.type = type;

    // Adjunta la vista al arbol de angular
    this.appref.attachView(toastElement.hostView);

    // Obtiene el elemento DOM del componente
    const domElement = toastElement.location.nativeElement;
    document.body.appendChild(domElement);
    

    // Elimina el toast del DOM después de 3 segundos
    setTimeout(() => {
      this.appref.detachView(toastElement.hostView);
      toastElement.destroy();
    }, 3000);


    }
  

}
