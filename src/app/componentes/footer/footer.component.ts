import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CATEGORIAS } from '../../data/categorias';
import { Categoria } from '../../models/categoria';

/** Pie de página común a toda la aplicación. */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  categorias: Categoria[] = CATEGORIAS;
  anio: number = new Date().getFullYear(); // año dinámico para el copyright
}
