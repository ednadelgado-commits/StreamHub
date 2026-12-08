
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Conexiones } from '../../services/conexiones';

@Component({
  selector: 'app-inicio-sesion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './inicio-sesion.html',
  styleUrl: './inicio-sesion.css'
})
export class InicioSesion {

  constructor(private conexiones: Conexiones, private router: Router) {}

  correo: string = '';
  contrasena: string = '';
  mensaje: string = '';

  iniciarSesion() {

    if (this.correo === '' || this.contrasena === '') {

      this.mensaje = 'Por favor, completa todos los campos.';

    } else {

      const usuario = this.conexiones.iniciarSesion(this.correo, this.contrasena);
      if (usuario) {
        this.mensaje = '¡Bienvenido, ' + usuario.nombre + '!';
        this.router.navigate([usuario.rol === 'administrador' ? '/administrador' : '/perfil']);
      } else {
        this.mensaje = 'Correo o contraseña incorrectos.';
      }

    }

  }

}
