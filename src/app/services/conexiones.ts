import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Conexiones {
  private serviciosFinanzas?: string[];

  publicarServiciosFinanzas(servicios: string[]): void {
    this.serviciosFinanzas = servicios;
  }

  obtenerServiciosFinanzas(): string[] | undefined {
    return this.serviciosFinanzas;
  }
}
