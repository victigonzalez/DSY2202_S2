import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { CATEGORIAS } from '../../data/categorias';
import { ClpPipe } from '../../pipes/clp.pipe';

/**
 * Dashboard del administrador (ruta protegida).
 * Muestra estadísticas del catálogo calculadas desde el ProductoService.
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ClpPipe],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  totalProductos = 0;
  totalCategorias = CATEGORIAS.length;
  conDescuento = 0;
  valorInventario = 0;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    const productos = this.productoService.listar();
    this.totalProductos = productos.length;
    this.conDescuento = productos.filter(p => p.descuento).length;
    this.valorInventario = productos.reduce((suma, p) => suma + p.precio, 0);
  }
}
