import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './http/auth.interceptor';



@NgModule({
  providers: [
    {
       provide: HTTP_INTERCEPTORS,
       useClass: AuthInterceptor,
      multi: true // Permite múltiples interceptores
    }
  ],
  declarations: [],
  imports: [
    CommonModule
  ]
})
export class CoreModule {
   // Evita que se importe más de una vez
   constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
      if (parentModule) {
         throw new Error('CoreModule ya fue importado. Solo debe importarse en AppModule.');
      }
   }
 }
