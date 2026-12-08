import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Conexiones, GrupoResumen } from '../../services/conexiones';

@Component({
  imports: [],
  selector: 'app-admin',
  styleUrl: './admin.css',
  templateUrl: './admin.html',
})
export class Admin implements OnInit {
  titulo = 'Panel de administracion';
  mostrarinfo = false;
  accesoPermitido = false;

  constructor(private conexiones: Conexiones, private router: Router) {}

  ngOnInit(): void {
    if (!this.conexiones.esAdministradorActivo()) {
      this.router.navigate(['/']);
      return;
    }
    this.accesoPermitido = true;
  }

  get usuarios(): number {
    return this.conexiones.obtenerUsuarios().length;
  }

  get totalGrupos(): number {
    return this.conexiones.obtenerGrupos().length;
  }

  get pendientes(): number {
    return this.conexiones.obtenerConteoSolicitudesPendientes();
  }

  get volumen(): string {
    return this.conexiones.obtenerVolumenMesActual().toLocaleString('es-MX');
  }

  get listaGrupos(): GrupoResumen[] {
    return this.conexiones.obtenerGruposResumen();
  }

  eliminar(id: number): void {
    this.conexiones.eliminarGrupo(id);
  }
}
