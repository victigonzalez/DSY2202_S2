import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Juego } from '../../models/juego';
import { Categoria } from '../../models/categoria';
import { CATEGORIAS } from '../../data/categorias';
import { ProductoService } from '../../services/producto.service';
import { ClpPipe } from '../../pipes/clp.pipe';

/**
 * Gestión de productos / inventario (ruta protegida para admin).
 * Permite listar, agregar, editar y eliminar productos del catálogo.
 */
@Component({
  selector: 'app-admin-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, ClpPipe],
  templateUrl: './admin-productos.component.html',
  styleUrl: './admin-productos.component.css'
})
export class AdminProductosComponent implements OnInit {
  productos: Juego[] = [];
  categorias: Categoria[] = CATEGORIAS;

  /** Producto en edición/creación, enlazado al formulario con ngModel. */
  modelo: Juego = this.nuevoModelo();
  editando = false;
  error = ''; // mensaje de validación del formulario

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.refrescar();
  }

  /** Vuelve a leer la lista de productos del servicio. */
  refrescar(): void {
    this.productos = this.productoService.listar();
  }

  /** Modelo vacío para crear un producto nuevo (sin imagen automática). */
  private nuevoModelo(): Juego {
    return {
      id: 0,
      nombre: '',
      categoria: 'estrategia',
      descripcion: '',
      precio: 0,
      jugadores: '',
      duracion: '',
      imagen: ''
    };
  }

  /** Carga un producto en el formulario para editarlo. */
  editar(producto: Juego): void {
    this.modelo = { ...producto };
    this.editando = true;
    this.error = '';
  }

  /** Valida y guarda: actualiza si se estaba editando, o crea uno nuevo. */
  guardar(): void {
    // Validaciones básicas antes de guardar.
    if (this.modelo.nombre.trim() === '') {
      this.error = 'El nombre es obligatorio.';
      return;
    }
    if (this.modelo.precio === null || this.modelo.precio === undefined) {
      this.error = 'El precio es obligatorio.';
      return;
    }
    if (this.modelo.precio < 0) {
      this.error = 'El precio no puede ser negativo.';
      return;
    }

    this.error = '';
    if (this.editando) {
      this.productoService.actualizar(this.modelo);
    } else {
      this.productoService.agregar(this.modelo);
    }
    this.cancelar();
    this.refrescar();
  }

  /** Elimina un producto. */
  eliminar(id: number): void {
    this.productoService.eliminar(id);
    this.refrescar();
  }

  /** Limpia el formulario y sale del modo edición. */
  cancelar(): void {
    this.modelo = this.nuevoModelo();
    this.editando = false;
    this.error = '';
  }
}
