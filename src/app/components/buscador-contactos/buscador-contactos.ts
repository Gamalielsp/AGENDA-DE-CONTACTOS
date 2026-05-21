import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips'; // <-- Importante para los Chips de Angular Material
import { ContactosService } from '../../services/contactos';

/**
 * ==========================================================
 * COMPONENTE: BuscadorContactosComponent (MODIFICADO - PARTE 3)
 * ==========================================================
 *
 * Añadida la funcionalidad de filtrado visual por categorías
 * mediante Chips de Angular Material que actualizan el estado reactivo.
 */
@Component({
  selector: 'app-buscador-contactos',
  standalone: true,
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatChipsModule // <-- Agregado en los imports
  ],
  template: `
    <mat-card class="section-card">
      <mat-card-content>
        <div class="section-heading">
          <div class="heading-icon">
            <mat-icon>search</mat-icon>
          </div>

          <div class="heading-text">
            <h2>Buscar contacto</h2>
            <p>Filtra por nombre, teléfono, correo o categoría</p>
          </div>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Buscar contacto</mat-label>
          <input
            matInput
            type="text"
            name="busqueda"
            placeholder="Ej. Juan, 951..., correo@..."
            [(ngModel)]="texto"
            (input)="buscar()"
          >
          <mat-icon matSuffix>manage_search</mat-icon>
        </mat-form-field>

        <div class="categoria-chips-container">
          <span class="chips-label">Categoría:</span>
          <mat-chip-listbox 
            [value]="contactosService.categoriaSeleccionada()" 
            (change)="filtrarPorCategoria($event.value)"
          >
            <mat-chip-option value="todos" color="primary">Todos</mat-chip-option>
            <mat-chip-option value="personal">Personal</mat-chip-option>
            <mat-chip-option value="trabajo">Trabajo</mat-chip-option>
            <mat-chip-option value="familia">Familia</mat-chip-option>
          </mat-chip-listbox>
        </div>

      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    :host {
      display: block;
      margin-bottom: 24px;
    }

    .section-card {
      border-radius: 24px;
      overflow: hidden;
    }

    .section-heading {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 14px;
    }

    .heading-icon {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      border-radius: 14px;
      background: rgba(37, 99, 235, 0.10);
      color: #2563eb;
      flex-shrink: 0;
    }

    .heading-text {
      min-width: 0;
    }

    .heading-text h2 {
      margin: 0 0 4px;
      font-size: 1.35rem;
      font-weight: 700;
      color: #0f172a;
    }

    .heading-text p {
      margin: 0;
      color: #64748b;
      font-size: 0.95rem;
      line-height: 1.4;
    }

    .full-width {
      width: 100%;
    }

    /* Estilos nuevos para los Chips de la Parte 3 */
    .categoria-chips-container {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 12px;
      flex-wrap: wrap;
    }

    .chips-label {
      font-weight: 500;
      color: #475569;
      font-size: 0.9rem;
    }
  `]
})
export class BuscadorContactosComponent {
  // Cambiamos a 'public' para poder leer la señal de lectura 'categoriaSeleccionada()' en el template HTML
  public contactosService = inject(ContactosService);

  texto = '';

  buscar(): void {
    this.contactosService.actualizarTextoBusqueda(this.texto);
  }

  /**
   * PARTE 3: Maneja el cambio de categoría cuando el usuario da clic en un chip.
   * Si deselecciona el chip, el valor llega undefined, por lo que restablecemos a 'todos'.
   */
  filtrarPorCategoria(categoria: string | undefined): void {
    const categoriaFinal = categoria || 'todos';
    this.contactosService.actualizarCategoria(categoriaFinal);
  }
}