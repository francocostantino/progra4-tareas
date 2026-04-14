import { Component, inject } from '@angular/core';
import { Github } from '../../services/github';

@Component({
  selector: 'app-perfil',
  imports: [],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export default class Perfil {
  githubService = inject(Github);

  ngOnInit(){
    this.githubService.obtenerUsuarioGithub();
  }

  traerUsuario(){
    console.log(this.githubService.usuarioGitHub())
  }
}
