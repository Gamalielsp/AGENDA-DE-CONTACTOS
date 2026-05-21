import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Contacto, ContactoCreate } from '../models/contacto';
import { Observable } from 'rxjs';

/**
 * ==========================================================
 * SERVICIO DE CONTACTOS (MODIFICADO - PARTE 2)
 * ==========================================================
 */
@Injectable({
  providedIn: 'root'
})
export class ContactosService {

  private http = inject(HttpClient);
  private readonly apiUrl = 'http://127.0.0.1:8000/contactos';

  // State Signals bases
  private contactosSignal = signal<Contacto[]>([]);
  contactos = this.contactosSignal.asReadonly();

  private textoBusquedaSignal = signal<string>('');
  textoBusqueda = this.textoBusquedaSignal.asReadonly();

  /**
   * ----------------------------------------------------------
   * ACTIVIDAD 3: Signal para categoría seleccionada
   * ----------------------------------------------------------
   * Guarda la opción del filtro del desplegable en la interfaz.
   * Valores posibles: 'todos', 'personal', 'trabajo', 'familia'.
   */
  private categoriaSeleccionadaSignal = signal<string>('todos');
  categoriaSeleccionada = this.categoriaSeleccionadaSignal.asReadonly();

  // Signals de utilidad
  private cargandoSignal = signal<boolean>(false);
  cargando = this.cargandoSignal.asReadonly();

  private errorSignal = signal<string>('');
  error = this.errorSignal.asReadonly();

  /**
   * ----------------------------------------------------------
   * ACTIVIDAD 4: Computed derivado para filtrado reactivo
   * ----------------------------------------------------------
   * Ahora depende de tres señales independientes:
   * - contactosSignal
   * - textoBusquedaSignal
   * - categoriaSeleccionadaSignal
   * * Si cambia el texto de búsqueda o la categoría, Angular
   * recalcula automáticamente la lista resultante.
   */
  contactosFiltrados = computed(() => {
    let lista = this.contactosSignal();
    const texto = this.textoBusquedaSignal().trim().toLowerCase();
    const categoria = this.categoriaSeleccionadaSignal();

    // 1. Filtrado por Categoría si no es 'todos'
    if (categoria !== 'todos') {
      lista = lista.filter(c => c.categoria === categoria);
    }

    // 2. Filtrado por Texto de búsqueda
    if (texto) {
      lista = lista.filter(contacto =>
        contacto.nombre.toLowerCase().includes(texto) ||
        contacto.telefono.toLowerCase().includes(texto) ||
        contacto.correo.toLowerCase().includes(texto)
      );
    }

    return lista;
  });

  totalContactos = computed(() => this.contactosSignal().length);

  /**
   * ----------------------------------------------------------
   * Método para actualizar la categoría seleccionada
   * ----------------------------------------------------------
   */
  actualizarCategoria(nuevaCategoria: string): void {
    this.categoriaSeleccionadaSignal.set(nuevaCategoria);
  }

  /**
   * ----------------------------------------------------------
   * ACTIVIDAD 2: Crear método obtenerPorCategoria
   * ----------------------------------------------------------
   * Consume el nuevo endpoint GET /contactos/categoria/{categoria}
   * de nuestro backend FastAPI.
   */
  obtenerPorCategoria(categoria: string): Observable<Contacto[]> {
    return this.http.get<Contacto[]>(`${this.apiUrl}/categoria/${categoria}`);
  }

  // Métodos CRUD base existentes
  cargarContactos(): void {
    this.cargandoSignal.set(true);
    this.errorSignal.set('');

    this.http.get<Contacto[]>(`${this.apiUrl}/`).subscribe({
      next: (respuesta) => {
        this.contactosSignal.set(respuesta);
        this.cargandoSignal.set(false);
      },
      error: () => {
        this.errorSignal.set('No se pudieron cargar los contactos desde el servidor.');
        this.cargandoSignal.set(false);
      }
    });
  }

  actualizarTextoBusqueda(texto: string): void {
    this.textoBusquedaSignal.set(texto);
  }

  agregar(datos: ContactoCreate): void {
    this.errorSignal.set('');
    this.http.post<Contacto>(`${this.apiUrl}/`, datos).subscribe({
      next: (contactoCreado) => {
        this.contactosSignal.update(listaActual => [...listaActual, contactoCreado]);
      },
      error: () => {
        this.errorSignal.set('No se pudo guardar el contacto.');
      }
    });
  }

  actualizar(id: number, datos: ContactoCreate): void {
    this.errorSignal.set('');
    this.http.put<Contacto>(`${this.apiUrl}/${id}`, datos).subscribe({
      next: (contactoActualizado) => {
        this.contactosSignal.update(listaActual =>
          listaActual.map(contacto =>
            contacto.id === id ? contactoActualizado : contacto
          )
        );
      },
      error: () => {
        this.errorSignal.set('No se pudo actualizar el contacto.');
      }
    });
  }

  eliminar(id: number): void {
    this.errorSignal.set('');
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.contactosSignal.update(listaActual =>
          listaActual.filter(contacto => contacto.id !== id)
        );
      },
      error: () => {
        this.errorSignal.set('No se pudo eliminar el contacto.');
      }
    });
  }

  obtenerPorId(id: number): Contacto | undefined {
    return this.contactosSignal().find(contacto => contacto.id === id);
  }
}