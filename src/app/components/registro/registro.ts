
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conexiones, Usuario } from '../../services/conexiones';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {

  constructor(private conexiones: Conexiones) {}

  get usuariosRegistrados(): readonly Usuario[] {
    return this.conexiones.obtenerUsuarios();
  }

  nombre: string = '';
  correo: string = '';
  contrasena: string = '';
  confirmarContrasena: string = '';

  mensaje: string = '';
  registroCorrecto: boolean = false;

  registrar() {

    if (
      this.nombre.trim() === '' ||
      this.correo.trim() === '' ||
      this.contrasena === '' ||
      this.confirmarContrasena === ''
    ) {

      this.mensaje = 'Por favor, completa todos los campos.';
      this.registroCorrecto = false;

    } else if (!this.correo.includes('@') || !this.correo.includes('.')) {

      this.mensaje = 'Ingresa un correo electrónico válido.';
      this.registroCorrecto = false;

    } else if (this.contrasena.length < 8) {

      this.mensaje = 'La contraseña debe tener mínimo 8 caracteres.';
      this.registroCorrecto = false;

    } else if (this.contrasena !== this.confirmarContrasena) {

      this.mensaje = 'Las contraseñas no coinciden.';
      this.registroCorrecto = false;

    } else {

      const agregado = this.conexiones.registrarUsuario({
        nombre: this.nombre,
        correo: this.correo,
        contrasena: this.contrasena,
      });

      if (!agregado) {
        this.mensaje = 'Ese correo ya está registrado.';
        this.registroCorrecto = false;
        return;
      }

      this.mensaje = '¡Registro completado correctamente!';
      this.registroCorrecto = true;

    }

  }

}
