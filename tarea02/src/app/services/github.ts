import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Github {
  http = inject(HttpClient)
  usuario = 'francocostantino'
  apiGithub = 'https://api.github.com/users/'
  usuarioGitHub = signal<any | null>(null)


obtenerUsuarioGithub(){
  const peticion = this.http.get<any>(this.apiGithub + this.usuario)

  const subscripcion = peticion.subscribe((data) =>{
    if(data){
      console.log(data);
      this.usuarioGitHub.set(data);
    }
subscripcion.unsubscribe();
  })
}
}
