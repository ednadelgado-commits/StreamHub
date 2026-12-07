import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; 
import { CommonModule } from '@angular/common';
import { Conexiones } from '../../services/conexiones';

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule, RouterLink],  
  templateUrl: './grupos.html',
  styleUrls: ['./grupos.css']
})

export class Grupos {

  Titulo = "Grupos";
  mostrar: boolean = false;
  categoriaSeleccionada: string = 'Todos';
  grupos = [
    { nombre: 'Netflix Premium', plataforma: 'Netflix', categoria: 'Series y películas', color: 'bg-rose-500/10 text-rose-400', admin: 'Ana Lopez', participantes: '4 de 5', costo: '$80 MXN', ocupacion: '80%', barra: 'w-4/5' },
    { nombre: 'HBO Max', plataforma: 'HBO Max', categoria: 'Series y películas', color: 'bg-indigo-500/10 text-indigo-400', admin: 'Diego Herrera', participantes: '3 de 5', costo: '$50 MXN', ocupacion: '60%', barra: 'w-3/5' },
    { nombre: 'Disney+', plataforma: 'Disney+', categoria: 'Series y películas', color: 'bg-blue-500/10 text-blue-400', admin: 'María Torres', participantes: '3 de 5', costo: '$50 MXN', ocupacion: '60%', barra: 'w-3/5' },
    { nombre: 'Apple TV+', plataforma: 'Apple TV+', categoria: 'Series y películas', color: 'bg-slate-500/10 text-slate-300', admin: 'Sofía Ramírez', participantes: '2 de 4', costo: '$50 MXN', ocupacion: '50%', barra: 'w-1/2' },
    { nombre: 'Universal+', plataforma: 'Universal+', categoria: 'Series y películas', color: 'bg-amber-500/10 text-amber-400', admin: 'Jorge Castillo', participantes: '3 de 4', costo: '$45 MXN', ocupacion: '75%', barra: 'w-3/4' },
    { nombre: 'Prime Video', plataforma: 'Prime Video', categoria: 'Series y películas', color: 'bg-sky-500/10 text-sky-400', admin: 'Carlos Mendoza', participantes: '4 de 5', costo: '$40 MXN', ocupacion: '80%', barra: 'w-4/5' },
    { nombre: 'Paramount+', plataforma: 'Paramount+', categoria: 'Series y películas', color: 'bg-blue-500/10 text-blue-400', admin: 'Laura Méndez', participantes: '3 de 6', costo: '$35 MXN', ocupacion: '50%', barra: 'w-1/2' },
    { nombre: 'ViX Premium', plataforma: 'ViX', categoria: 'Series y películas', color: 'bg-orange-500/10 text-orange-400', admin: 'Roberto Díaz', participantes: '4 de 5', costo: '$110 MXN', ocupacion: '80%', barra: 'w-4/5' },
    { nombre: 'Spotify Familiar', plataforma: 'Spotify', categoria: 'Música', color: 'bg-emerald-500/10 text-emerald-400', admin: 'Luis Rivas', participantes: '4 de 5', costo: '$130 MXN', ocupacion: '80%', barra: 'w-4/5' },
    { nombre: 'Canva Pro', plataforma: 'Canva', categoria: 'Herramientas', color: 'bg-purple-500/10 text-purple-400', admin: 'Valeria Cruz', participantes: '3 de 5', costo: '$30 MXN', ocupacion: '60%', barra: 'w-3/5' }
  ];
}
