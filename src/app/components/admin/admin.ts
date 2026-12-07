import { Component } from '@angular/core';

@Component({
  imports: [], //vacio pq no se necesita nada externo
  selector: 'app-admin',  //nombre de etiqueta
  styleUrl: './admin.css', //css que usa
  templateUrl: './admin.html', //html que usa
})
//todo lo que va dentro de la clase del componente
//lo puede leer HTML con interpolacion {{}}
export class Admin {
  titulo = 'Panel de administracion';
  mostrarinfo= false;

  usuarios=248;
  totalGrupos=36;
  pendientes=9;
  volumen ='18,240';
}
