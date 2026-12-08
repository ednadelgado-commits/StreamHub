import { Injectable } from '@angular/core';

export type RolUsuario = 'cliente' | 'administrador';
export type CategoriaPlataforma = 'Streaming' | 'Música' | 'Diseño';
export type EstadoSolicitud = 'Pendiente' | 'Aprobada' | 'Rechazada';

export interface Plataforma {
  id: number;
  nombre: string;
  logo: string;
  categoria: CategoriaPlataforma;
  precio: number;
  tipoCobro: string;
  duracion: string;
  capacidad: string;
  garantia?: string;
  destacado?: boolean;
}

export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  contrasena: string;
  rol: RolUsuario;
}

export interface Grupo {
  id: number;
  nombre: string;
  plataformaId: number;
  administradorId: number;
  capacidad: number;
  participantesIds: number[];
  categoria: string;
  estado: string;
}

export interface Solicitud {
  id: number;
  usuarioId: number;
  grupoId: number;
  mensaje: string;
  estado: EstadoSolicitud;
}

export interface MovimientoFinanciero {
  id: number;
  usuarioId?: number;
  grupoId?: number | null;
  servicio: string;
  concepto: string;
  tipo: 'Ingreso' | 'Gasto';
  monto: number;
  metodo: string;
  fecha: string;
  estado: 'Completado' | 'Pendiente';
  // Etiqueta para una cuenta externa que no tenga un grupo asociado.
  grupo?: string;
}

export interface GrupoResumen {
  id: number;
  nombre: string;
  plataformaId: number;
  plataforma: string;
  categoria: string;
  color: string;
  administradorId: number;
  administrador: string;
  participantes: string;
  totalParticipantes: number;
  capacidad: number;
  costo: string;
  ocupacion: string;
  barra: string;
  estado: string;
}

export interface SolicitudResumen {
  id: number;
  usuarioId: number;
  grupoId: number;
  nombre: string;
  mensaje: string;
  estado: EstadoSolicitud;
}

export interface ParticipanteResumen {
  id: number;
  usuarioId: number;
  grupoId: number;
  nombre: string;
  esTitular: boolean;
}

interface DatoGuardado {
  existe: boolean;
  valor: any;
}

@Injectable({ providedIn: 'root' })
export class Conexiones {
  private readonly claveUsuarios = 'streamhub_usuarios';
  private readonly claveUsuarioActivo = 'streamhub_usuario_activo_id';
  private readonly claveGrupos = 'streamhub_grupos';
  private readonly claveSolicitudes = 'streamhub_solicitudes';
  private readonly claveMovimientos = 'streamhub_movimientos';
  private readonly claveContadorUsuarios = 'streamhub_contador_usuarios';
  private readonly claveContadorGrupos = 'streamhub_contador_grupos';
  private readonly claveContadorSolicitudes = 'streamhub_contador_solicitudes';
  private readonly claveContadorMovimientos = 'streamhub_contador_movimientos';

  private usuarios: Usuario[] = [
    {
      id: 1,
      nombre: 'Carlos Mendoza',
      correo: 'usuario@streamhub.com',
      contrasena: '12345678',
      rol: 'cliente',
    },
    {
      id: 2,
      nombre: 'Administrador',
      correo: 'admin@streamhub.com',
      contrasena: 'admin123',
      rol: 'administrador',
    },
  ];

  private usuarioActivoId: number | null = null;

  private plataformas: Plataforma[] = [
    { id: 1, nombre: 'Netflix', logo: 'logos/netflix.png', categoria: 'Streaming', precio: 80, tipoCobro: 'por perfil', duracion: '1 mes', capacidad: '5 pantallas' },
    { id: 2, nombre: 'HBO Max', logo: 'logos/hbo.png', categoria: 'Streaming', precio: 50, tipoCobro: 'por perfil', duracion: '1 mes', capacidad: '5 pantallas' },
    { id: 3, nombre: 'Disney+', logo: 'logos/disney.png', categoria: 'Streaming', precio: 50, tipoCobro: 'por perfil', duracion: '1 mes', capacidad: '5 pantallas' },
    { id: 4, nombre: 'Apple TV+', logo: 'logos/apple.png', categoria: 'Streaming', precio: 50, tipoCobro: 'por perfil', duracion: '1 mes', capacidad: '4 pantallas' },
    { id: 5, nombre: 'Universal+', logo: 'logos/universal.png', categoria: 'Streaming', precio: 45, tipoCobro: 'por perfil', duracion: '1 mes', capacidad: '4 pantallas' },
    { id: 6, nombre: 'Prime Video', logo: 'logos/prime.png', categoria: 'Streaming', precio: 40, tipoCobro: 'por perfil', duracion: '1 mes', capacidad: '5 pantallas' },
    { id: 7, nombre: 'Paramount+', logo: 'logos/paramount.png', categoria: 'Streaming', precio: 35, tipoCobro: 'por perfil', duracion: '1 mes', capacidad: '6 pantallas' },
    { id: 8, nombre: 'ViX Premium', logo: 'logos/vix.png', categoria: 'Streaming', precio: 110, tipoCobro: 'por perfil', duracion: 'Anual', capacidad: 'Cupo 5', garantia: '10 meses de garantía', destacado: true },
    { id: 9, nombre: 'Spotify', logo: 'logos/spo.png', categoria: 'Música', precio: 130, tipoCobro: 'por perfil', duracion: '3 meses', capacidad: 'Cupo 5' },
    { id: 10, nombre: 'Canva Pro', logo: 'logos/canva.png', categoria: 'Diseño', precio: 30, tipoCobro: 'por link', duracion: '1 mes', capacidad: 'Acceso por invitación' },
  ];

  private plataformaSeleccionadaId = 1;

  private grupos: Grupo[] = [
    { id: 1, nombre: 'Netflix Premium', plataformaId: 1, administradorId: 1, capacidad: 5, participantesIds: [1], categoria: 'Series y películas', estado: 'Activo' },
    { id: 2, nombre: 'HBO Max', plataformaId: 2, administradorId: 1, capacidad: 5, participantesIds: [1], categoria: 'Series y películas', estado: 'Activo' },
    { id: 3, nombre: 'Disney+', plataformaId: 3, administradorId: 1, capacidad: 5, participantesIds: [1], categoria: 'Series y películas', estado: 'Activo' },
    { id: 4, nombre: 'Apple TV+', plataformaId: 4, administradorId: 1, capacidad: 4, participantesIds: [1], categoria: 'Series y películas', estado: 'Activo' },
    { id: 5, nombre: 'Universal+', plataformaId: 5, administradorId: 1, capacidad: 4, participantesIds: [1], categoria: 'Series y películas', estado: 'Activo' },
    { id: 6, nombre: 'Prime Video', plataformaId: 6, administradorId: 1, capacidad: 5, participantesIds: [1], categoria: 'Series y películas', estado: 'Activo' },
    { id: 7, nombre: 'Paramount+', plataformaId: 7, administradorId: 1, capacidad: 6, participantesIds: [1], categoria: 'Series y películas', estado: 'Activo' },
    { id: 8, nombre: 'ViX Premium', plataformaId: 8, administradorId: 2, capacidad: 5, participantesIds: [2], categoria: 'Series y películas', estado: 'Activo' },
    { id: 9, nombre: 'Spotify Familiar', plataformaId: 9, administradorId: 2, capacidad: 5, participantesIds: [2], categoria: 'Música', estado: 'Activo' },
    { id: 10, nombre: 'Canva Pro', plataformaId: 10, administradorId: 2, capacidad: 5, participantesIds: [2], categoria: 'Herramientas', estado: 'Activo' },
  ];

  private solicitudes: Solicitud[] = [];
  private movimientos: MovimientoFinanciero[] = [];
  private siguienteUsuarioId = 3;
  private siguienteGrupoId = 11;
  private siguienteSolicitudId = 1;
  private siguienteMovimientoId = 1;

  constructor() {
    this.cargarDatos();
  }

  obtenerUsuarios(): readonly Usuario[] {
    return this.esAdministradorActivo() ? this.usuarios : [];
  }

  obtenerUsuarioActivo(): Usuario | undefined {
    return this.usuarios.find(usuario => usuario.id === this.usuarioActivoId);
  }

  registrarUsuario(datos: Pick<Usuario, 'nombre' | 'correo' | 'contrasena'>): boolean {
    const correo = datos.correo.trim().toLowerCase();
    const correoEnUso = this.usuarios.some(usuario => usuario.correo.toLowerCase() === correo);
    if (correoEnUso || !datos.nombre.trim() || !correo || !datos.contrasena) {
      return false;
    }

    this.usuarios.push({
      id: this.siguienteUsuarioId,
      nombre: datos.nombre.trim(),
      correo: datos.correo.trim(),
      contrasena: datos.contrasena,
      rol: 'cliente',
    });
    this.siguienteUsuarioId++;
    this.guardarDato(this.claveUsuarios, this.usuarios);
    this.guardarDato(this.claveContadorUsuarios, this.siguienteUsuarioId);
    return true;
  }

  iniciarSesion(correo: string, contrasena: string): Usuario | undefined {
    const usuario = this.usuarios.find(registrado =>
      registrado.correo.toLowerCase() === correo.trim().toLowerCase() &&
      registrado.contrasena === contrasena,
    );

    this.usuarioActivoId = usuario?.id ?? null;
    if (this.usuarioActivoId === null) {
      this.eliminarDato(this.claveUsuarioActivo);
    } else {
      this.guardarDato(this.claveUsuarioActivo, this.usuarioActivoId);
    }
    return usuario;
  }

  cerrarSesion(): void {
    this.usuarioActivoId = null;
    this.eliminarDato(this.claveUsuarioActivo);
  }

  haySesion(): boolean {
    return this.obtenerUsuarioActivo() !== undefined;
  }

  esClienteActivo(): boolean {
    return this.obtenerUsuarioActivo()?.rol === 'cliente';
  }

  esAdministradorActivo(): boolean {
    return this.obtenerUsuarioActivo()?.rol === 'administrador';
  }

  puedeAdministrarGrupo(grupoId: number): boolean {
    const usuario = this.obtenerUsuarioActivo();
    const grupo = this.obtenerGrupo(grupoId);
    return !!usuario && !!grupo &&
      (usuario.rol === 'administrador' || grupo.administradorId === usuario.id);
  }

  actualizarUsuarioActivo(nombre: string, correo: string): boolean {
    const usuario = this.obtenerUsuarioActivo();
    if (!usuario || usuario.rol !== 'cliente') {
      return false;
    }

    const correoNuevo = correo.trim();
    const repetido = this.usuarios.some(otro =>
      otro.id !== usuario.id && otro.correo.toLowerCase() === correoNuevo.toLowerCase(),
    );
    if (repetido) {
      return false;
    }

    usuario.nombre = nombre.trim();
    usuario.correo = correoNuevo;
    this.guardarDato(this.claveUsuarios, this.usuarios);
    return true;
  }

  obtenerPlataformas(): readonly Plataforma[] {
    return this.plataformas;
  }

  obtenerPlataforma(id: number): Plataforma | undefined {
    return this.plataformas.find(plataforma => plataforma.id === id);
  }

  obtenerCategoriasPlataforma(): string[] {
    const categorias: string[] = [];
    for (const plataforma of this.plataformas) {
      if (!categorias.includes(plataforma.categoria)) {
        categorias.push(plataforma.categoria);
      }
    }
    return categorias;
  }

  seleccionarPlataforma(id: number): void {
    if (this.obtenerPlataforma(id)) {
      this.plataformaSeleccionadaId = id;
    }
  }

  obtenerPlataformaSeleccionadaId(): number {
    return this.plataformaSeleccionadaId;
  }

  publicarPlataforma(nombre: string): void {
    const plataforma = this.plataformas.find(item => item.nombre === nombre);
    if (plataforma) {
      this.seleccionarPlataforma(plataforma.id);
    }
  }

  obtenerPlataformaSeleccionada(): Plataforma | undefined {
    return this.obtenerPlataforma(this.plataformaSeleccionadaId);
  }

  obtenerServiciosFinanzas(): string[] {
    return [...this.plataformas.map(plataforma => plataforma.nombre), 'Otro'];
  }

  obtenerGrupos(): readonly Grupo[] {
    return this.grupos;
  }

  obtenerGrupo(id: number): Grupo | undefined {
    return this.grupos.find(grupo => grupo.id === id);
  }

  obtenerGrupoPorNombre(nombre: string): Grupo | undefined {
    return this.grupos.find(grupo => grupo.nombre.toLowerCase() === nombre.trim().toLowerCase());
  }

  obtenerGruposDeUsuarioActivo(): readonly Grupo[] {
    return this.usuarioActivoId === null
      ? []
      : this.grupos.filter(grupo => grupo.administradorId === this.usuarioActivoId);
  }

  obtenerGruposResumen(): GrupoResumen[] {
    return this.grupos.map(grupo => {
      const plataforma = this.obtenerPlataforma(grupo.plataformaId);
      const administrador = this.usuarios.find(usuario => usuario.id === grupo.administradorId);
      const cantidad = grupo.participantesIds.length;
      const porcentaje = grupo.capacidad ? Math.round(cantidad / grupo.capacidad * 100) : 0;

      return {
        id: grupo.id,
        nombre: grupo.nombre,
        plataformaId: grupo.plataformaId,
        plataforma: plataforma?.nombre ?? '',
        categoria: grupo.categoria,
        color: this.colorGrupo(grupo.plataformaId),
        administradorId: grupo.administradorId,
        administrador: administrador?.nombre ?? 'Usuario no disponible',
        participantes: `${cantidad} de ${grupo.capacidad}`,
        totalParticipantes: cantidad,
        capacidad: grupo.capacidad,
        costo: `$${plataforma?.precio ?? 0} MXN`,
        ocupacion: `${porcentaje}%`,
        barra: this.barraOcupacion(porcentaje),
        estado: cantidad >= grupo.capacidad ? 'Completo' : grupo.estado,
      };
    });
  }

  obtenerGruposDisponiblesParaSolicitud(): GrupoResumen[] {
    const usuario = this.obtenerUsuarioActivo();
    if (!usuario || usuario.rol !== 'cliente') return [];

    return this.obtenerGruposResumen().filter(resumen => {
      const grupo = this.obtenerGrupo(resumen.id);
      return !!grupo && grupo.administradorId !== usuario.id &&
        grupo.participantesIds.length < grupo.capacidad &&
        !grupo.participantesIds.includes(usuario.id) &&
        !this.solicitudes.some(solicitud =>
          solicitud.usuarioId === usuario.id && solicitud.grupoId === grupo.id && solicitud.estado === 'Pendiente',
        );
    });
  }

  crearGrupo(nombre: string, plataformaId: number, capacidad: number): Grupo | undefined {
    const plataforma = this.obtenerPlataforma(plataformaId);
    const usuario = this.obtenerUsuarioActivo();
    const nombreGrupo = nombre.trim();
    const maximo = plataforma ? this.capacidadNumerica(plataforma.capacidad) : undefined;

    if (!plataforma || !usuario || !nombreGrupo || !Number.isInteger(capacidad) || capacidad < 2 ||
        (maximo !== undefined && capacidad > maximo)) {
      return undefined;
    }

    const categoria = plataforma.categoria === 'Streaming'
      ? 'Series y películas'
      : plataforma.categoria === 'Diseño' ? 'Herramientas' : plataforma.categoria;

    const grupo: Grupo = {
      id: this.siguienteGrupoId,
      nombre: nombreGrupo,
      plataformaId,
      administradorId: usuario.id,
      capacidad,
      participantesIds: [usuario.id],
      categoria,
      estado: 'Activo',
    };
    this.grupos.push(grupo);
    this.siguienteGrupoId++;
    this.guardarDato(this.claveGrupos, this.grupos);
    this.guardarDato(this.claveContadorGrupos, this.siguienteGrupoId);
    return grupo;
  }

  eliminarGrupo(id: number): boolean {
    const indice = this.grupos.findIndex(grupo => grupo.id === id);
    if (indice < 0 || !this.puedeAdministrarGrupo(id)) {
      return false;
    }

    this.grupos.splice(indice, 1);
    this.solicitudes = this.solicitudes.filter(solicitud => solicitud.grupoId !== id);
    this.guardarDato(this.claveGrupos, this.grupos);
    this.guardarDato(this.claveSolicitudes, this.solicitudes);
    return true;
  }

  validarSolicitud(grupoId: number, mensaje: string): string {
    const usuario = this.obtenerUsuarioActivo();
    if (!usuario || usuario.rol !== 'cliente') {
      return 'Inicia sesión como cliente para enviar una solicitud.';
    }
    const grupo = this.obtenerGrupo(grupoId);
    if (!mensaje.trim()) {
      return 'Completa el mensaje.';
    }
    if (!grupo) {
      return 'El grupo seleccionado no existe.';
    }
    if (grupo.administradorId === usuario.id) {
      return 'No puedes solicitar ingreso a un grupo que administras.';
    }
    if (grupo.participantesIds.length >= grupo.capacidad) {
      return 'Este grupo no tiene plazas disponibles.';
    }
    if (grupo.participantesIds.includes(usuario.id)) {
      return 'Ya perteneces a este grupo.';
    }
    const repetida = this.solicitudes.some(solicitud =>
      solicitud.usuarioId === usuario.id && solicitud.grupoId === grupoId && solicitud.estado === 'Pendiente',
    );
    if (repetida) {
      return 'Ya tienes una solicitud pendiente para este grupo.';
    }
    return '';
  }

  crearSolicitud(grupoId: number, mensaje: string): Solicitud | undefined {
    if (this.validarSolicitud(grupoId, mensaje)) {
      return undefined;
    }
    const usuario = this.obtenerUsuarioActivo();
    if (!usuario || usuario.rol !== 'cliente') return undefined;

    const solicitud: Solicitud = {
      id: this.siguienteSolicitudId,
      usuarioId: usuario.id,
      grupoId,
      mensaje: mensaje.trim(),
      estado: 'Pendiente',
    };
    this.solicitudes.push(solicitud);
    this.siguienteSolicitudId++;
    this.guardarDato(this.claveSolicitudes, this.solicitudes);
    this.guardarDato(this.claveContadorSolicitudes, this.siguienteSolicitudId);
    return solicitud;
  }

  obtenerSolicitudesPendientesDeMisGrupos(): SolicitudResumen[] {
    return this.solicitudes
      .filter(solicitud => solicitud.estado === 'Pendiente' &&
        (this.esAdministradorActivo() ||
          this.obtenerGrupo(solicitud.grupoId)?.administradorId === this.usuarioActivoId))
      .map(solicitud => ({
        id: solicitud.id,
        usuarioId: solicitud.usuarioId,
        grupoId: solicitud.grupoId,
        nombre: this.usuarios.find(usuario => usuario.id === solicitud.usuarioId)?.nombre ?? 'Usuario no disponible',
        mensaje: solicitud.mensaje,
        estado: solicitud.estado,
      }));
  }

  obtenerSolicitudesDelUsuarioActivo(): SolicitudResumen[] {
    const usuario = this.obtenerUsuarioActivo();
    if (!usuario || usuario.rol !== 'cliente') return [];

    return this.solicitudes
      .filter(solicitud => solicitud.usuarioId === usuario.id)
      .map(solicitud => ({
        id: solicitud.id,
        usuarioId: solicitud.usuarioId,
        grupoId: solicitud.grupoId,
        nombre: usuario.nombre,
        mensaje: solicitud.mensaje,
        estado: solicitud.estado,
      }));
  }

  resolverSolicitud(id: number, aceptar: boolean): boolean {
    const solicitud = this.solicitudes.find(item => item.id === id && item.estado === 'Pendiente');
    if (!solicitud) {
      return false;
    }

    const grupo = this.obtenerGrupo(solicitud.grupoId);
    if (!grupo || !this.puedeAdministrarGrupo(grupo.id)) {
      return false;
    }

    if (aceptar) {
      if (grupo.participantesIds.length >= grupo.capacidad ||
          grupo.participantesIds.includes(solicitud.usuarioId)) {
        return false;
      }
      grupo.participantesIds.push(solicitud.usuarioId);
      solicitud.estado = 'Aprobada';
      this.guardarDato(this.claveGrupos, this.grupos);
    } else {
      solicitud.estado = 'Rechazada';
    }
    this.guardarDato(this.claveSolicitudes, this.solicitudes);
    return true;
  }

  obtenerParticipantes(grupoId?: number): ParticipanteResumen[] {
    const participantes: ParticipanteResumen[] = [];
    const grupos = grupoId === undefined
      ? this.grupos
      : this.grupos.filter(grupo => grupo.id === grupoId);

    for (const grupo of grupos) {
      for (const usuarioId of grupo.participantesIds) {
        const usuario = this.usuarios.find(item => item.id === usuarioId);
        if (usuario) {
          participantes.push({
            id: usuarioId,
            usuarioId,
            grupoId: grupo.id,
            nombre: usuario.nombre,
            esTitular: usuarioId === grupo.administradorId,
          });
        }
      }
    }
    return participantes;
  }

  quitarParticipante(grupoId: number, usuarioId: number): boolean {
    const grupo = this.obtenerGrupo(grupoId);
    if (!grupo || !this.puedeAdministrarGrupo(grupoId) || usuarioId === grupo.administradorId) {
      return false;
    }

    const indice = grupo.participantesIds.indexOf(usuarioId);
    if (indice < 0) {
      return false;
    }
    grupo.participantesIds.splice(indice, 1);
    this.guardarDato(this.claveGrupos, this.grupos);
    return true;
  }

  obtenerMovimientos(): readonly MovimientoFinanciero[] {
    const usuario = this.obtenerUsuarioActivo();
    if (!usuario) return [];
    return usuario.rol === 'administrador'
      ? this.movimientos
      : this.movimientos.filter(movimiento => movimiento.usuarioId === usuario.id);
  }

  agregarMovimiento(datos: Omit<MovimientoFinanciero, 'id' | 'usuarioId'>): MovimientoFinanciero | undefined {
    const usuario = this.obtenerUsuarioActivo();
    if (!usuario || usuario.rol !== 'cliente') {
      return undefined;
    }

    const movimiento: MovimientoFinanciero = {
      ...datos,
      id: this.siguienteMovimientoId,
      usuarioId: usuario.id,
    };
    this.movimientos.push(movimiento);
    this.siguienteMovimientoId++;
    this.guardarDato(this.claveMovimientos, this.movimientos);
    this.guardarDato(this.claveContadorMovimientos, this.siguienteMovimientoId);
    return movimiento;
  }

  obtenerTotalMovimientos(): number {
    return this.obtenerMovimientos().reduce((total, movimiento) => total + movimiento.monto, 0);
  }

  obtenerVolumenMesActual(): number {
    const hoy = new Date();
    const periodo = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}`;
    return this.obtenerMovimientos()
      .filter(movimiento => movimiento.fecha.startsWith(periodo))
      .reduce((total, movimiento) => total + movimiento.monto, 0);
  }

  obtenerConteoSolicitudesPendientes(): number {
    return this.obtenerSolicitudesPendientesDeMisGrupos().length;
  }

  private cargarDatos(): void {
    const usuariosGuardados = this.leerDato(this.claveUsuarios);
    if (!usuariosGuardados.existe) {
      this.guardarDato(this.claveUsuarios, this.usuarios);
    } else if (this.validarUsuarios(usuariosGuardados.valor)) {
      this.usuarios = usuariosGuardados.valor;
    }

    const gruposGuardados = this.leerDato(this.claveGrupos);
    if (!gruposGuardados.existe) {
      this.guardarDato(this.claveGrupos, this.grupos);
    } else if (this.validarGrupos(gruposGuardados.valor)) {
      this.grupos = gruposGuardados.valor;
    }

    const solicitudesGuardadas = this.leerDato(this.claveSolicitudes);
    if (!solicitudesGuardadas.existe) {
      this.guardarDato(this.claveSolicitudes, this.solicitudes);
    } else if (this.validarSolicitudes(solicitudesGuardadas.valor)) {
      this.solicitudes = solicitudesGuardadas.valor;
    }

    const movimientosGuardados = this.leerDato(this.claveMovimientos);
    if (!movimientosGuardados.existe) {
      this.guardarDato(this.claveMovimientos, this.movimientos);
    } else if (this.validarMovimientos(movimientosGuardados.valor)) {
      this.movimientos = movimientosGuardados.valor;
    }

    const usuarioActivoGuardado = this.leerDato(this.claveUsuarioActivo);
    if (usuarioActivoGuardado.existe && Number.isInteger(usuarioActivoGuardado.valor) &&
        this.usuarios.some(usuario => usuario.id === usuarioActivoGuardado.valor)) {
      this.usuarioActivoId = usuarioActivoGuardado.valor;
    }

    this.siguienteUsuarioId = this.cargarContador(
      this.claveContadorUsuarios,
      this.mayorId(this.usuarios),
    );
    this.siguienteGrupoId = this.cargarContador(
      this.claveContadorGrupos,
      this.mayorId(this.grupos),
    );
    this.siguienteSolicitudId = this.cargarContador(
      this.claveContadorSolicitudes,
      this.mayorId(this.solicitudes),
    );
    this.siguienteMovimientoId = this.cargarContador(
      this.claveContadorMovimientos,
      this.mayorId(this.movimientos),
    );
  }

  private leerDato(clave: string): DatoGuardado {
    if (typeof localStorage === 'undefined') {
      return { existe: false, valor: null };
    }

    try {
      const contenido = localStorage.getItem(clave);
      if (contenido === null) {
        return { existe: false, valor: null };
      }
      return { existe: true, valor: JSON.parse(contenido) };
    } catch {
      return { existe: true, valor: null };
    }
  }

  private guardarDato(clave: string, valor: any): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
    } catch {
      // La aplicación sigue funcionando en memoria si el navegador no permite guardar.
    }
  }

  private eliminarDato(clave: string): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.removeItem(clave);
    } catch {
      // El estado en memoria ya quedó cerrado aunque no se pueda borrar la clave.
    }
  }

  private cargarContador(clave: string, mayorId: number): number {
    const guardado = this.leerDato(clave);
    if (guardado.existe && Number.isInteger(guardado.valor) && guardado.valor > mayorId) {
      return guardado.valor;
    }

    const siguiente = mayorId + 1;
    this.guardarDato(clave, siguiente);
    return siguiente;
  }

  private mayorId(elementos: { id: number }[]): number {
    let mayor = 0;
    for (const elemento of elementos) {
      if (elemento.id > mayor) mayor = elemento.id;
    }
    return mayor;
  }

  private validarUsuarios(valor: any): valor is Usuario[] {
    if (!Array.isArray(valor)) return false;
    const ids: number[] = [];
    const correos: string[] = [];
    for (const usuario of valor) {
      if (!usuario || !Number.isInteger(usuario.id) || usuario.id < 1 ||
          typeof usuario.nombre !== 'string' || typeof usuario.correo !== 'string' ||
          typeof usuario.contrasena !== 'string' ||
          (usuario.rol !== 'cliente' && usuario.rol !== 'administrador') ||
          ids.includes(usuario.id) || correos.includes(usuario.correo.toLowerCase())) {
        return false;
      }
      ids.push(usuario.id);
      correos.push(usuario.correo.toLowerCase());
    }
    return true;
  }

  private validarGrupos(valor: any): valor is Grupo[] {
    if (!Array.isArray(valor)) return false;
    const ids: number[] = [];
    for (const grupo of valor) {
      if (!grupo || !Number.isInteger(grupo.id) || grupo.id < 1 || ids.includes(grupo.id) ||
          typeof grupo.nombre !== 'string' || typeof grupo.categoria !== 'string' ||
          typeof grupo.estado !== 'string' || !Number.isInteger(grupo.plataformaId) ||
          !this.obtenerPlataforma(grupo.plataformaId) || !Number.isInteger(grupo.administradorId) ||
          !this.usuarios.some(usuario => usuario.id === grupo.administradorId) ||
          !Number.isInteger(grupo.capacidad) || grupo.capacidad < 2 ||
          !Array.isArray(grupo.participantesIds) || grupo.participantesIds.length > grupo.capacidad ||
          !grupo.participantesIds.includes(grupo.administradorId)) {
        return false;
      }
      const participantesUnicos: number[] = [];
      for (const usuarioId of grupo.participantesIds) {
        if (!Number.isInteger(usuarioId) || participantesUnicos.includes(usuarioId) ||
            !this.usuarios.some(usuario => usuario.id === usuarioId)) {
          return false;
        }
        participantesUnicos.push(usuarioId);
      }
      ids.push(grupo.id);
    }
    return true;
  }

  private validarSolicitudes(valor: any): valor is Solicitud[] {
    if (!Array.isArray(valor)) return false;
    const ids: number[] = [];
    for (const solicitud of valor) {
      if (!solicitud || !Number.isInteger(solicitud.id) || solicitud.id < 1 || ids.includes(solicitud.id) ||
          !Number.isInteger(solicitud.usuarioId) ||
          !this.usuarios.some(usuario => usuario.id === solicitud.usuarioId) ||
          !Number.isInteger(solicitud.grupoId) || !this.obtenerGrupo(solicitud.grupoId) ||
          typeof solicitud.mensaje !== 'string' ||
          (solicitud.estado !== 'Pendiente' && solicitud.estado !== 'Aprobada' && solicitud.estado !== 'Rechazada')) {
        return false;
      }
      ids.push(solicitud.id);
    }
    return true;
  }

  private validarMovimientos(valor: any): valor is MovimientoFinanciero[] {
    if (!Array.isArray(valor)) return false;
    const ids: number[] = [];
    for (const movimiento of valor) {
      if (!movimiento || !Number.isInteger(movimiento.id) || movimiento.id < 1 || ids.includes(movimiento.id) ||
          !Number.isInteger(movimiento.usuarioId) ||
          !this.usuarios.some(usuario => usuario.id === movimiento.usuarioId) ||
          (movimiento.grupoId !== undefined && movimiento.grupoId !== null &&
            (!Number.isInteger(movimiento.grupoId) || movimiento.grupoId < 1)) ||
          typeof movimiento.servicio !== 'string' || typeof movimiento.concepto !== 'string' ||
          (movimiento.tipo !== 'Ingreso' && movimiento.tipo !== 'Gasto') ||
          typeof movimiento.monto !== 'number' || !Number.isFinite(movimiento.monto) || movimiento.monto < 0 ||
          typeof movimiento.metodo !== 'string' || typeof movimiento.fecha !== 'string' ||
          (movimiento.estado !== 'Completado' && movimiento.estado !== 'Pendiente') ||
          (movimiento.grupo !== undefined && typeof movimiento.grupo !== 'string')) {
        return false;
      }
      ids.push(movimiento.id);
    }
    return true;
  }

  private capacidadNumerica(capacidad: string): number | undefined {
    const numero = capacidad.match(/\d+/);
    return numero ? Number(numero[0]) : undefined;
  }

  private colorGrupo(plataformaId: number): string {
    const colores: Record<number, string> = {
      1: 'bg-rose-500/10 text-rose-400',
      2: 'bg-indigo-500/10 text-indigo-400',
      3: 'bg-blue-500/10 text-blue-400',
      4: 'bg-slate-500/10 text-slate-300',
      5: 'bg-amber-500/10 text-amber-400',
      6: 'bg-sky-500/10 text-sky-400',
      7: 'bg-blue-500/10 text-blue-400',
      8: 'bg-orange-500/10 text-orange-400',
      9: 'bg-emerald-500/10 text-emerald-400',
      10: 'bg-purple-500/10 text-purple-400',
    };
    return colores[plataformaId] ?? 'bg-slate-500/10 text-slate-300';
  }

  private barraOcupacion(porcentaje: number): string {
    if (porcentaje >= 100) return 'w-full';
    if (porcentaje >= 80) return 'w-4/5';
    if (porcentaje >= 75) return 'w-3/4';
    if (porcentaje >= 60) return 'w-3/5';
    if (porcentaje >= 50) return 'w-1/2';
    if (porcentaje >= 40) return 'w-2/5';
    if (porcentaje >= 25) return 'w-1/4';
    return 'w-1/5';
  }
}
