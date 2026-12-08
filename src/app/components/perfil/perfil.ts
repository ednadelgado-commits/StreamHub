
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Conexiones } from '../../services/conexiones';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  selector: 'app-perfil',
  styleUrl: './perfil.css',
  templateUrl: './perfil.html',
})
export class Perfil implements OnInit {

  serviciosFinanzas: string[];
  accesoPermitido = false;

  constructor(private conexiones: Conexiones, private router: Router) {
    this.serviciosFinanzas = this.conexiones.obtenerServiciosFinanzas();
  }

  ngOnInit(): void {
    if (!this.conexiones.esClienteActivo()) {
      this.router.navigate([this.conexiones.esAdministradorActivo() ? '/administrador' : '/inicio-sesion']);
      return;
    }
    this.accesoPermitido = true;
    this.actualizarDatosUsuario();
  }

  titulo = 'Perfil';

  mostrarinfo = false;
  editar = false;

  nombre: string = '';
  correo: string = '';

  nuevoNombre: string = '';
  nuevoCorreo: string = '';

  mensaje: string = '';

  actualizarDatosUsuario(): void {
    const usuario = this.conexiones.obtenerUsuarioActivo();
    if (usuario) {
      this.nombre = usuario.nombre;
      this.correo = usuario.correo;
    }
  }

  editarPerfil() {

    this.nuevoNombre = this.nombre;
    this.nuevoCorreo = this.correo;

    this.editar = true;
    this.mensaje = '';

  }

  guardarCambios() {

    if (this.nuevoNombre.trim() === '' || this.nuevoCorreo.trim() === '') {

      this.mensaje = 'Completa todos los campos.';

    } else {

      const actualizado = this.conexiones.actualizarUsuarioActivo(this.nuevoNombre, this.nuevoCorreo);
      if (!actualizado) {
        this.mensaje = 'Ese correo ya está registrado.';
        return;
      }

      this.actualizarDatosUsuario();

      this.editar = false;
      this.mensaje = 'Perfil actualizado correctamente.';

    }

  }

  cancelarEdicion() {

    this.editar = false;
    this.mensaje = '';

  }
    servicios = [
    {
      nombre: 'Crunchyroll Mega Fan',
      estado: 'Buscando cupo'
    },
    {
      nombre: 'Apple One Familiar',
      estado: 'Buscando cupo'
    }
  ];

  nuevoServicio: string = '';

  agregarServicio() {

    if (this.nuevoServicio.trim() === '') {

      return;

    }

    this.servicios.push({
      nombre: this.nuevoServicio,
      estado: 'Buscando cupo'
    });

    this.nuevoServicio = '';

  }

  eliminarServicio(indice: number) {

    this.servicios.splice(indice, 1);

  }
  mostrarFormularioServicio: boolean = false;
  notificacionCobros: boolean = true;
  notificacionSolicitudes: boolean = true;
  reporteMensual: boolean = false;
}
