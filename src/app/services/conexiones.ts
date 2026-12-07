import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
  export class Conexiones {
  private serviciosFinanzas?: string[];
  private plataformaSeleccionada?: string;
  publicarServiciosFinanzas(servicios: string[]): void {
    this.serviciosFinanzas = servicios;
  }

  obtenerServiciosFinanzas(): string[] | undefined {
    return this.serviciosFinanzas;
  }
  publicarPlataforma(nombre: string): void {
    this.plataformaSeleccionada = nombre;
  }

  obtenerPlataforma(): string | undefined {
    return this.plataformaSeleccionada;
  }
}
