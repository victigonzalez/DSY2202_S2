# 🎲 La Taberna del Dado — Angular

Tienda de juegos de mesa desarrollada en **Angular 18** con **Bootstrap 5**,
manejo de **roles**, **carrito de compras**, **panel de administración**,
**formularios reactivos**, **pruebas unitarias** y documentación con **Compodoc**.

> Requiere Node.js 18+ y Angular CLI 18.

## Cuentas de prueba

| Rol | Correo | Contraseña |
|-----|--------|-----------|
| Administrador | admin@latabernadeldado.cl | Admin123 |
| Cliente | cliente@correo.cl | Cliente123 |

## Roles y navegación

- **Visitante** (sin sesión): ve el catálogo, login y registro.
- **Cliente**: ve el **carrito** (con contador) y puede agregar productos desde el catálogo y el detalle.
- **Administrador**: ve el **Dashboard** y la **gestión de productos (inventario)**.

Las rutas de admin están protegidas con `adminGuard` y las de cliente con `authGuard`,
de modo que las restricciones son reales: si intentas entrar sin permiso, te redirige.

## Estructura

```
src/
├── styles.css                  # CSS GLOBAL (variables, animaciones, formularios, footer)
├── assets/img/                 # Imágenes (assets)
└── app/
    ├── app.component.*         # Raíz: navbar + <router-outlet> + footer
    ├── app.config.ts           # Configuración de la app (providers, router)
    ├── app.routes.ts           # Rutas + guards
    ├── models/                 # Interfaces: Juego, Categoria, Usuario
    ├── data/                   # Datos estáticos: juegos.ts, categorias.ts
    ├── services/               # AuthService, ProductoService, CarritoService
    ├── guards/                 # authGuard, adminGuard
    ├── pipes/                  # ClpPipe (formato de precio en pesos)
    ├── validadores/            # Validadores reactivos (password, edad, coincidencia)
    └── componentes/
        ├── navbar/             # Navegación dinámica según rol
        ├── footer/
        ├── home/               # Categorías (*ngFor)
        ├── productos/          # Listado + filtro (ngModel) + grilla 12 col
        ├── producto-card/      # Hijo: @Input juego, @Output agregar
        ├── detalle/            # /detalle/:id
        ├── carrito/            # Carrito de compras (cliente)
        ├── admin-dashboard/    # Dashboard del admin
        ├── admin-productos/    # Inventario / CRUD de productos
        ├── login/  registro/  recuperar/  perfil/   # Formularios reactivos
```

## Arquitectura de módulos

El proyecto usa **componentes standalone**, el enfoque recomendado en Angular 18.
En esta arquitectura, `app.config.ts` cumple el rol del antiguo `AppModule`
(registra el router y los providers) y cada componente declara sus propias
dependencias en su array `imports`. No se usan `NgModule` clásicos porque
los componentes standalone los reemplazan.

## Formularios reactivos y validaciones

Los cuatro formularios (login, registro, recuperar, perfil) usan `ReactiveFormsModule`.
Validaciones de la contraseña (4+): longitud 6-18, al menos una mayúscula, al menos
un número y coincidencia entre las dos contraseñas. Además: campos obligatorios
(excepto dirección), formato de email y edad mínima de 13 años. Cada formulario
tiene botón de enviar y de limpiar, y muestra mensajes de error por campo.

## Directivas y paso de datos

- **ngFor**: categorías (navbar, home, footer), productos, tablas.
- **ngIf**: badges de descuento, estados vacíos, enlaces según rol.
- **ngModel**: buscador de productos, cantidades del carrito, formulario de inventario.
- **@Input / @Output**: `producto-card` recibe el juego y emite el evento de "agregar".
- **Servicios**: `CarritoService` y `AuthService` comparten estado entre componentes.

## Responsividad

Se usa la **grilla de 12 columnas de Bootstrap** (`row`, `col-12 col-sm-6 col-lg-4`,
etc.), adaptando el diseño a **móvil, tablet y escritorio**.

## Pruebas unitarias (Jasmine + Karma)

Se incluyen **4 archivos** de pruebas:

1. `validadores/validadores.spec.ts` — validadores de contraseña, coincidencia y edad.
2. `componentes/registro/registro.component.spec.ts` — creación y validez del formulario.
3. `services/auth.service.spec.ts` — login, roles, logout y registro.
4. `services/carrito.service.spec.ts` — agregar, cantidades, total y vaciar.

## Documentación (Compodoc)

La documentación generada está en la carpeta **`documentation/`**.

## Autor

Víctor González — Desarrollo Full Stack II (DSY2202), Duoc UC
