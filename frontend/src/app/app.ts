import { Component, inject, signal } from '@angular/core';
import { Tarea, TareaService } from './tarea.service';
import { computed } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  private servicio = inject(TareaService);
  protected tareas = signal<Tarea[]>([]);
  protected error = signal('');
  protected total = computed(() => this.tareas().length);

  constructor() {
    this.cargar();
  }

  cargar() {
    this.servicio.listar().subscribe({
      next: (datos) => {
        this.tareas.set(datos);
        this.error.set('');
      },
      error: () => this.error.set('No se pudo conectar con el backend'),
    });
  }

  agregar(input: HTMLInputElement) {
    const titulo = input.value.trim();
    if (!titulo) return;
    this.servicio.crear(titulo).subscribe({
      next: () => {
        input.value = '';
        this.cargar();
      },
      error: () => this.error.set('No se pudo guardar la tarea'),
    });
  }

  borrar(id: number) {
    this.servicio.borrar(id).subscribe({
      next: () => this.cargar(),
      error: () => this.error.set('No se pudo borrar la tarea'),
    });
  }
}
