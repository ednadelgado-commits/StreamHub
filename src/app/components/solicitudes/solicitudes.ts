import { Component, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  Conexiones,
  GrupoResumen,
  ParticipanteResumen,
  SolicitudResumen,
} from '../../services/conexiones';

type AccionModal = 'enviar' | 'aceptar' | 'rechazar' | 'expulsar';

interface NuevaSolicitud {
  nombre: string;
  grupoId: number;
  mensaje: string;
}

@Component({
  selector: 'app-solicitudes',
  imports: [FormsModule],
  templateUrl: './solicitudes.html',
  styleUrl: './solicitudes.css',
})
export class Solicitudes implements OnInit {
  nombreSolicitante = '';
  grupoParaSolicitudId = 0;
  mensajeSolicitud = '';
  grupoSeleccionadoId = 0;
  busquedaSolicitudes = '';
  filtroGrupoSolicitud = 'todos';

  modalAbierto = false;
  accionModal: AccionModal | null = null;
  solicitudSeleccionada: SolicitudResumen | null = null;
  participanteSeleccionado: ParticipanteResumen | null = null;
  solicitudPorEnviar: NuevaSolicitud | null = null;
  aviso = '';
  tipoAviso: 'exito' | 'error' = 'exito';
  accesoPermitido = false;

  constructor(private conexiones: Conexiones, private router: Router) {}

  ngOnInit(): void {
    if (!this.conexiones.haySesion()) {
      this.router.navigate(['/inicio-sesion']);
      return;
    }
    this.accesoPermitido = true;
    this.nombreSolicitante = this.conexiones.obtenerUsuarioActivo()?.nombre ?? '';
    this.grupoSeleccionadoId = this.grupos[0]?.id ?? 0;
    this.grupoParaSolicitudId = this.gruposParaSolicitud[0]?.id ?? 0;
  }

  get esCliente(): boolean {
    return this.conexiones.esClienteActivo();
  }

  get esAdministrador(): boolean {
    return this.conexiones.esAdministradorActivo();
  }

  get grupos(): GrupoResumen[] {
    return this.conexiones.obtenerGruposResumen();
  }

  get gruposParaSolicitud(): GrupoResumen[] {
    return this.conexiones.obtenerGruposDisponiblesParaSolicitud();
  }

  get solicitudesPendientes(): SolicitudResumen[] {
    return this.conexiones.obtenerSolicitudesPendientesDeMisGrupos();
  }

  get misSolicitudes(): SolicitudResumen[] {
    return this.conexiones.obtenerSolicitudesDelUsuarioActivo();
  }

  get participantes(): ParticipanteResumen[] {
    return this.conexiones.obtenerParticipantes();
  }

  get grupoSeleccionado(): GrupoResumen | undefined {
    return this.grupos.find(grupo => grupo.id === this.grupoSeleccionadoId);
  }

  get solicitudesFiltradas(): SolicitudResumen[] {
    const texto = this.busquedaSolicitudes.trim().toLowerCase();
    return this.solicitudesPendientes.filter(solicitud => {
      const nombreGrupo = this.nombreGrupo(solicitud.grupoId).toLowerCase();
      const coincideTexto = solicitud.nombre.toLowerCase().includes(texto) ||
        nombreGrupo.includes(texto) || solicitud.mensaje.toLowerCase().includes(texto);
      const coincideGrupo = this.filtroGrupoSolicitud === 'todos' ||
        solicitud.grupoId === Number(this.filtroGrupoSolicitud);
      return coincideTexto && coincideGrupo;
    });
  }

  get participantesFiltrados(): ParticipanteResumen[] {
    return this.participantes.filter(participante => participante.grupoId === this.grupoSeleccionadoId);
  }

  get totalParticipantesGrupo(): number {
    return this.ocupados(this.grupoSeleccionadoId);
  }

  get plazasDisponibles(): number {
    return this.plazasDeGrupo(this.grupoSeleccionadoId);
  }

  nombreGrupo(grupoId: number): string {
    return this.grupos.find(grupo => grupo.id === grupoId)?.nombre ?? 'Grupo no disponible';
  }

  ocupados(grupoId: number): number {
    return this.conexiones.obtenerParticipantes(grupoId).length;
  }

  plazasDeGrupo(grupoId: number): number {
    const grupo = this.grupos.find(item => item.id === grupoId);
    return grupo ? Math.max(0, grupo.capacidad - this.ocupados(grupoId)) : 0;
  }

  obtenerIniciales(nombre: string): string {
    const palabras = nombre.trim().split(' ').filter(palabra => palabra.length > 0);
    let iniciales = palabras[0]?.charAt(0) ?? '';
    if (palabras.length > 1) {
      iniciales += palabras[1].charAt(0);
    }
    return iniciales.toUpperCase();
  }

  cambiarGrupo(grupoId: string): void {
    this.grupoSeleccionadoId = Number(grupoId);
  }

  puedeResolverSolicitud(grupoId: number): boolean {
    return this.conexiones.puedeAdministrarGrupo(grupoId);
  }

  validarSolicitud(_nombre: string, grupoId: number, mensaje: string): string {
    if (!this.conexiones.obtenerUsuarioActivo()) {
      return 'Inicia sesión para enviar una solicitud.';
    }
    return this.conexiones.validarSolicitud(grupoId, mensaje);
  }

  prepararEnvio(): void {
    const usuario = this.conexiones.obtenerUsuarioActivo();
    const mensaje = this.mensajeSolicitud.trim();
    const grupoId = Number(this.grupoParaSolicitudId);
    const error = this.validarSolicitud(usuario?.nombre ?? '', grupoId, mensaje);

    if (error) {
      this.mostrarAviso(error, 'error');
      return;
    }

    this.solicitudPorEnviar = { nombre: usuario?.nombre ?? '', grupoId, mensaje };
    this.solicitudSeleccionada = null;
    this.participanteSeleccionado = null;
    this.accionModal = 'enviar';
    this.modalAbierto = true;
  }

  abrirSolicitud(accion: 'aceptar' | 'rechazar', id: number): void {
    const solicitud = this.solicitudesPendientes.find(item => item.id === id);
    if (!solicitud) return;

    this.solicitudSeleccionada = solicitud;
    this.participanteSeleccionado = null;
    this.solicitudPorEnviar = null;
    this.accionModal = accion;
    this.modalAbierto = true;
  }

  abrirParticipante(accion: 'expulsar', id: number): void {
    const participante = this.participantesFiltrados.find(item => item.id === id);
    if (!participante || participante.esTitular) return;

    this.participanteSeleccionado = participante;
    this.solicitudSeleccionada = null;
    this.solicitudPorEnviar = null;
    this.accionModal = accion;
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
    this.accionModal = null;
    this.solicitudSeleccionada = null;
    this.participanteSeleccionado = null;
    this.solicitudPorEnviar = null;
  }

  @HostListener('document:keydown.escape')
  cerrarConEscape(): void {
    if (this.modalAbierto) {
      this.cerrarModal();
    }
  }

  confirmarAccion(): void {
    if (this.accionModal === 'enviar' && this.solicitudPorEnviar) {
      const nueva = this.solicitudPorEnviar;
      const error = this.validarSolicitud(nueva.nombre, nueva.grupoId, nueva.mensaje);
      if (error) {
        this.mostrarAviso(error, 'error');
        this.cerrarModal();
        return;
      }

      const solicitud = this.conexiones.crearSolicitud(nueva.grupoId, nueva.mensaje);
      if (!solicitud) {
        this.mostrarAviso('No se pudo registrar la solicitud.', 'error');
        this.cerrarModal();
        return;
      }

      this.nombreSolicitante = this.conexiones.obtenerUsuarioActivo()?.nombre ?? '';
      this.mensajeSolicitud = '';
      this.busquedaSolicitudes = '';
      this.filtroGrupoSolicitud = 'todos';
      this.mostrarAviso('Solicitud de ' + nueva.nombre + ' enviada correctamente.');
    } else if (this.accionModal === 'aceptar' && this.solicitudSeleccionada) {
      const solicitud = this.solicitudSeleccionada;
      if (!this.conexiones.resolverSolicitud(solicitud.id, true)) {
        this.mostrarAviso('No hay plazas disponibles o no administras este grupo.', 'error');
        this.cerrarModal();
        return;
      }
      this.grupoSeleccionadoId = solicitud.grupoId;
      this.mostrarAviso(solicitud.nombre + ' fue aceptado en ' + this.nombreGrupo(solicitud.grupoId) + '.');
    } else if (this.accionModal === 'rechazar' && this.solicitudSeleccionada) {
      const solicitud = this.solicitudSeleccionada;
      if (!this.conexiones.resolverSolicitud(solicitud.id, false)) {
        this.mostrarAviso('No se pudo rechazar la solicitud.', 'error');
        this.cerrarModal();
        return;
      }
      this.mostrarAviso('Solicitud de ' + solicitud.nombre + ' rechazada.');
    } else if (this.accionModal === 'expulsar' && this.participanteSeleccionado) {
      const participante = this.participanteSeleccionado;
      if (!this.conexiones.quitarParticipante(participante.grupoId, participante.usuarioId)) {
        this.mostrarAviso('Solo el administrador puede retirar participantes.', 'error');
        this.cerrarModal();
        return;
      }
      this.mostrarAviso(participante.nombre + ' fue retirado del grupo.');
    }
    this.cerrarModal();
  }

  cerrarAviso(): void {
    this.aviso = '';
  }

  mostrarAviso(mensaje: string, tipo: 'exito' | 'error' = 'exito'): void {
    this.aviso = mensaje;
    this.tipoAviso = tipo;
  }
}
