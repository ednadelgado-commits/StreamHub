import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conexiones, GrupoResumen, Plataforma } from '../../services/conexiones';

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './grupos.html',
  styleUrls: ['./grupos.css'],
})
export class Grupos {
  Titulo = 'Grupos';
  mostrar = false;
  categoriaSeleccionada = 'Todos';
  plataformaNuevaId: number;
  nombreNuevoGrupo = '';
  capacidadNuevoGrupo = 0;
  mensajeGrupo = '';

  constructor(private conexiones: Conexiones) {
    this.plataformaNuevaId = this.conexiones.obtenerPlataformaSeleccionadaId();
  }

  get grupos(): GrupoResumen[] {
    return this.conexiones.obtenerGruposResumen();
  }

  get misGrupos(): GrupoResumen[] {
    const usuario = this.conexiones.obtenerUsuarioActivo();
    return this.grupos.filter(grupo => grupo.administradorId === usuario?.id);
  }

  get sesionIniciada(): boolean {
    return this.conexiones.haySesion();
  }

  get puedeAdministrar(): boolean {
    return this.conexiones.haySesion();
  }

  get plataformas(): readonly Plataforma[] {
    return this.conexiones.obtenerPlataformas();
  }

  get categorias(): string[] {
    const categorias = ['Todos'];
    for (const grupo of this.grupos) {
      if (!categorias.includes(grupo.categoria)) {
        categorias.push(grupo.categoria);
      }
    }
    return categorias;
  }

  get capacidadMaxima(): number | null {
    const plataforma = this.conexiones.obtenerPlataforma(this.plataformaNuevaId);
    const numero = plataforma?.capacidad.match(/\d+/);
    return numero ? Number(numero[0]) : null;
  }

  seleccionarPlataforma(id: number | string): void {
    this.plataformaNuevaId = Number(id);
    this.conexiones.seleccionarPlataforma(this.plataformaNuevaId);
  }

  crearGrupo(): void {
    const grupo = this.conexiones.crearGrupo(
      this.nombreNuevoGrupo,
      this.plataformaNuevaId,
      Number(this.capacidadNuevoGrupo),
    );

    if (!grupo) {
      this.mensajeGrupo = 'Revisa el nombre, la plataforma y la capacidad del grupo.';
      return;
    }

    this.mensajeGrupo = 'Grupo creado correctamente.';
    this.nombreNuevoGrupo = '';
    this.capacidadNuevoGrupo = 0;
  }

  eliminarGrupo(id: number): void {
    const eliminado = this.conexiones.eliminarGrupo(id);
    this.mensajeGrupo = eliminado
      ? 'Grupo eliminado correctamente.'
      : 'Solo puedes eliminar grupos que administras.';
  }
}
