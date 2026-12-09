
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Conexiones } from '../../services/conexiones';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor(private conexiones: Conexiones, private router: Router) {}

  get usuarioActivo() {
    return this.conexiones.obtenerUsuarioActivo();
  }

  get esCliente(): boolean {
    return this.conexiones.esClienteActivo();
  }

  get esAdministrador(): boolean {
    return this.conexiones.esAdministradorActivo();
  }

  cerrarSesion(): void {
    this.conexiones.cerrarSesion();
    this.router.navigate(['/']);
  }
}
