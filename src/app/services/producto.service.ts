import { Injectable } from '@angular/core';
import { Juego } from '../models/juego';
import { JUEGOS } from '../data/juegos';

/**
 * Servicio que gestiona el catálogo de juegos (productos).
 *
 * Los productos se guardan en localStorage para que las modificaciones
 * (agregar, editar, eliminar) persistan aunque se recargue la página.
 * La primera vez carga los datos estáticos de `JUEGOS` como semilla.
 */
@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  /** Clave de almacenamiento en localStorage. */
  private readonly KEY = 'taberna_productos';

  /** Lista de productos en memoria (sincronizada con localStorage). */
  private productos: Juego[] = [];

  constructor() {
    const guardados = localStorage.getItem(this.KEY);
    if (guardados) {
      // Ya había productos guardados: los recuperamos.
      this.productos = JSON.parse(guardados);
    } else {
      // Primera vez: usamos los datos estáticos como punto de partida.
      this.productos = JUEGOS.map(j => ({ ...j }));
      this.persistir();
    }
  }

  /** Guarda la lista actual en localStorage. */
  private persistir(): void {
    localStorage.setItem(this.KEY, JSON.stringify(this.productos));
  }

  /** Devuelve todos los productos. */
  listar(): Juego[] {
    return this.productos;
  }

  /** Devuelve los productos de una categoría. */
  porCategoria(categoria: string): Juego[] {
    return this.productos.filter(p => p.categoria === categoria);
  }

  /** Busca un producto por su id. */
  porId(id: number): Juego | undefined {
    return this.productos.find(p => p.id === id);
  }

  /** Agrega un producto nuevo, asignándole un id automático. */
  agregar(producto: Juego): void {
    const nuevoId = this.productos.length
      ? Math.max(...this.productos.map(p => p.id)) + 1
      : 1;
    this.productos.push({ ...producto, id: nuevoId });
    this.persistir();
  }

  /** Actualiza un producto existente. */
  actualizar(producto: Juego): void {
    const i = this.productos.findIndex(p => p.id === producto.id);
    if (i !== -1) {
      this.productos[i] = { ...producto };
      this.persistir();
    }
  }

  /** Elimina un producto por su id. */
  eliminar(id: number): void {
    this.productos = this.productos.filter(p => p.id !== id);
    this.persistir();
  }
}
