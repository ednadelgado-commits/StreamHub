import { Component, computed, ElementRef, HostListener, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conexiones } from '../../services/conexiones';
import { Router } from '@angular/router';
import { GrupoResumen, Plataforma } from '../../services/conexiones';

@Component({
  selector: 'app-inicio',
  imports: [FormsModule],
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  categoriaActiva = signal<string>('Todos');
  busqueda = signal<string>('');

  inputBusqueda = viewChild<ElementRef<HTMLInputElement>>('inputBusqueda');

  plataformas: readonly Plataforma[] = [];
  seleccionada = signal<Plataforma | null>(null);
  grupoSolicitudId = 0;

  constructor(
    private conexiones: Conexiones,
    private router: Router,
  ) {
    this.plataformas = this.conexiones.obtenerPlataformas();
    const plataforma = this.conexiones.obtenerPlataformaSeleccionada();
    this.seleccionada.set(plataforma ?? this.plataformas[0] ?? null);
    this.grupoSolicitudId = this.gruposDisponiblesParaSeleccion[0]?.id ?? 0;
  }

  get categorias(): string[] {
    return ['Todos', ...this.conexiones.obtenerCategoriasPlataforma()];
  }

  plataformasFiltradas = computed(() => {
    const categoria = this.categoriaActiva();
    const texto = this.busqueda().trim().toLowerCase();

    return this.plataformas.filter((p) => {
      const coincideCategoria = categoria === 'Todos' || p.categoria === categoria;
      const coincideTexto =
        !texto ||
        p.nombre.toLowerCase().includes(texto) ||
        p.categoria.toLowerCase().includes(texto);

      return coincideCategoria && coincideTexto;
    });
  });

  seleccionar(p: Plataforma) {
    this.seleccionada.set(p);
    this.conexiones.seleccionarPlataforma(p.id);
    this.grupoSolicitudId = this.gruposDisponiblesParaSeleccion[0]?.id ?? 0;
  }

  get esCliente(): boolean {
    return this.conexiones.esClienteActivo();
  }

  get gruposDisponiblesParaSeleccion(): GrupoResumen[] {
    const plataforma = this.conexiones.obtenerPlataformaSeleccionada();
    return plataforma
      ? this.conexiones.obtenerGruposDisponiblesParaSolicitud()
          .filter(grupo => grupo.plataformaId === plataforma.id)
      : [];
  }

  actualizarBusqueda(event: Event) {
    const input = event.target as HTMLInputElement;
    this.busqueda.set(input.value);
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.inputBusqueda()?.nativeElement.focus();
    }
  }
  solicitarUnirme(): void {
    if (!this.conexiones.esClienteActivo()) {
      if (this.conexiones.esAdministradorActivo()) {
        alert('Solo los clientes pueden solicitar unirse a grupos.');
        return;
      }
      alert('Inicia sesión como cliente para solicitar unirte a un grupo.');
      this.router.navigate(['/inicio-sesion']);
      return;
    }

    const plataforma = this.conexiones.obtenerPlataformaSeleccionada();
    if (!plataforma) return;

    const grupo = this.gruposDisponiblesParaSeleccion.find(item => item.id === this.grupoSolicitudId)
      ?? this.gruposDisponiblesParaSeleccion[0];
    if (!grupo) {
      alert('No hay grupos disponibles de esta plataforma.');
      return;
    }

    const mensaje = window.prompt('Escribe un mensaje para el administrador:', 'Me gustaría unirme a este grupo.');
    if (mensaje === null) return;

    const error = this.conexiones.validarSolicitud(grupo.id, mensaje);
    if (error) {
      alert(error);
      return;
    }

    const solicitud = this.conexiones.crearSolicitud(grupo.id, mensaje);
    if (!solicitud) {
      alert('No se pudo registrar la solicitud.');
      return;
    }

    alert('Solicitud enviada correctamente al administrador de ' + grupo.nombre + '.');
    this.grupoSolicitudId = this.gruposDisponiblesParaSeleccion[0]?.id ?? 0;
  }
}
