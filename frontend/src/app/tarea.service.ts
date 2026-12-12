import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Tarea {
  id: number;
  titulo: string;
}

@Injectable({ providedIn: 'root' })
export class TareaService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/api/tareas';

  listar() {
    return this.http.get<Tarea[]>(this.url);
  }

  crear(titulo: string) {
    return this.http.post<Tarea>(this.url, { titulo });
  }

  borrar(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
