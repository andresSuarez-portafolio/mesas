import { Component, OnInit, Input } from '@angular/core';
import { Location } from '@angular/common';
import {
  IonIcon,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonContent,
  IonButton,
  IonButtons,
  IonFab,
  IonFabButton,
  IonFooter
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // ✅ Importar Router

interface Precio {
  idpre: number;
  tipo_prod: string;
  precio: number;
  cantidad: number;
}

interface Producto {
  id_pro: number;
  nombre: string;
  prefijo: string;
  descript: string;
  cat: number;
  img: string;
  disponible: number;
  inventariable: number;
  tcomida: string | null;
  precios: Precio[];
}

interface Mesa {
  idm: number;
  estado: 'libre' | 'ocupada';
  nombre: string | null;
}

interface Categoria {
  id: string;
  label: string;
  icon: string;
  catNumber: number;
}

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.scss'],
  standalone: true,
  imports: [
    IonFooter,
    IonFabButton,
    IonFab,
    IonButtons,
    IonContent,
    IonToolbar,
    IonTitle,
    IonHeader,
    CommonModule,
    IonIcon,
    IonButton
  ],
})
export class CatalogoComponent implements OnInit {
  @Input() mesaId: number | null = null;

  categorias: Categoria[] = [
    { id: 'todos', label: 'Todos', icon: 'grid', catNumber: 0 },
    { id: 'arroz', label: 'Arroz', icon: 'restaurant', catNumber: 1 },
    { id: 'chop', label: 'Chop Suey', icon: 'leaf', catNumber: 2 },
  ];

  selectedCat = 'todos';
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];

  mesas: Mesa[] = [
    { idm: 1, estado: 'libre', nombre: null },
    { idm: 2, estado: 'libre', nombre: null },
    { idm: 3, estado: 'libre', nombre: null },
    { idm: 4, estado: 'libre', nombre: null },
  ];

  constructor(private location: Location, private router: Router) {} // ✅ Agregar Router

  ngOnInit() {
    this.productos = this.inicializarProductos();
    this.productosFiltrados = [...this.productos];
  }

  private inicializarProductos(): Producto[] {
    return [
      {
        id_pro: 1,
        nombre: 'Arroz Especial con todas las carnes',
        prefijo: 'Aespecial',
        descript: 'Delicioso Arroz con todas las carnes',
        cat: 1,
        img: 'assets/bambu.jpg',
        disponible: 1,
        inventariable: 0,
        tcomida: null,
        precios: [
          { idpre: 2, tipo_prod: 'Mediano', precio: 30000, cantidad: 0 },
          { idpre: 1, tipo_prod: 'Cuarto', precio: 20000, cantidad: 0 },
          { idpre: 3, tipo_prod: 'Entero', precio: 50000, cantidad: 0 },
        ],
      },
      {
        id_pro: 2,
        nombre: 'Chop Suey Especial',
        prefijo: 'ChopEspecial',
        descript: 'Delicioso Chop Suey con verduras frescas',
        cat: 2,
        img: 'assets/hei.png',
        disponible: 1,
        inventariable: 0,
        tcomida: null,
        precios: [
          { idpre: 4, tipo_prod: 'Mediano', precio: 25000, cantidad: 0 },
          { idpre: 5, tipo_prod: 'Entero', precio: 40000, cantidad: 0 },
        ],
      },
    ];
  }

  goBack() {
    this.location.back();
  }

  selectCat(catId: string) {
    this.selectedCat = catId;
    const categoria = this.categorias.find(c => c.id === catId);

    if (!categoria || categoria.catNumber === 0) {
      this.productosFiltrados = [...this.productos];
    } else {
      this.productosFiltrados = this.productos.filter(p => p.cat === categoria.catNumber);
    }
  }

  agregarCantidad(precio: Precio) {
    precio.cantidad++;
  }

  disminuirCantidad(precio: Precio) {
    if (precio.cantidad > 0) {
      precio.cantidad--;
    }
  }

  obtenerProductosDelCarrito(): Producto[] {
    return this.productos
      .map(producto => ({
        ...producto,
        precios: producto.precios.filter(p => p.cantidad > 0)
      }))
      .filter(producto => producto.precios.length > 0);
  }

  // ✅ Botón flotante
  agregarProducto() {
    console.log('👉 Agregar producto nuevo');
    this.router.navigate(['/agregar']); // 👉 redirige a la página agregar
  }

  // ✅ Nuevo método para el carrito
  verCarrito() {
    console.log('🛒 Ver carrito');
    this.router.navigate(['/carrito']); // 👉 redirige a la página carrito
  }
}
