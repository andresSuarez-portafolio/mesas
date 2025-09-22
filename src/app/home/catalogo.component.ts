import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { CartService, CartItem } from '../services/cart.service';
import { ProductosService, Producto, Precio } from '../services/productos.service';
import {
  IonIcon,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonContent,
  IonButton,
  IonButtons,
  IonFab,
  IonFabButton
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';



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
    IonHeader,
    IonTitle,
    IonToolbar,
    IonContent,
    IonButton,
    IonButtons,
    IonFab,
    IonFabButton,
    CommonModule,
    IonIcon
  ],
})
export class CatalogoComponent implements OnInit, OnDestroy {
  @Input() mesaId: number | null = null;

  categorias: Categoria[] = [
    { id: 'todos', label: 'Todos', icon: 'grid', catNumber: 0 },
    { id: 'arroz', label: 'Arroz', icon: 'restaurant', catNumber: 1 },
    { id: 'chop', label: 'Chop Suey', icon: 'leaf', catNumber: 2 },
  ];

  selectedCat = 'todos';
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  private cartSubscription: Subscription | undefined;
  cartItemCount = 0;

  constructor(
    private router: Router,
    private cartService: CartService,
    private productosService: ProductosService,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Obtenemos el ID de la mesa de la URL
    this.activatedRoute.paramMap.subscribe(params => {
      const id = params.get('mesaId');
      this.mesaId = id ? +id : null;
    });

    this.productos = this.inicializarProductos();
    this.productosFiltrados = [...this.productos];
    this.sincronizarCantidadesDesdeCarrito();

    // Suscribirse a cambios en el carrito
    this.cartSubscription = this.cartService.cart$.subscribe(() => {
      this.sincronizarCantidadesDesdeCarrito();
    });
  }

  ngOnDestroy(): void {
    this.cartSubscription?.unsubscribe();
  }

  private inicializarProductos(): Producto[] {
    // Cargar productos desde el servicio
    return this.productosService.getProductos();
  }

  private sincronizarCantidadesDesdeCarrito(): void {
    const cartItems = this.cartService.getCartItems();
    const cartItemsMap = new Map(cartItems.map(item => [item.id, item.cantidad]));

    this.productos.forEach(prod => {
      prod.precios.forEach(precio => {
        precio.cantidad = cartItemsMap.get(precio.idpre) || 0;
      });
    });

    // Calcular el total de items en el carrito
    this.cartItemCount = cartItems.reduce((total, item) => total + item.cantidad, 0);
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }

  selectCat(catId: string): void {
    this.selectedCat = catId;
    const categoria = this.categorias.find(c => c.id === catId);

    if (!categoria || categoria.catNumber === 0) {
      this.productosFiltrados = [...this.productos];
    } else {
      this.productosFiltrados = this.productos.filter(p => p.cat === categoria.catNumber);
    }
  }

  agregarCantidad(precio: Precio): void {
    precio.cantidad++;
    this.sincronizarConServicio(precio);
  }

  disminuirCantidad(precio: Precio): void {
    if (precio.cantidad > 0) {
      precio.cantidad--;
      this.sincronizarConServicio(precio);
    }
  }

  private sincronizarConServicio(precio: Precio): void {
    const productoPadre = this.productos.find(p => p.precios.some(pr => pr.idpre === precio.idpre));
    if (productoPadre) {
      const item: CartItem = {
        id: precio.idpre,
        nombre: `${productoPadre.nombre} - ${precio.tipo_prod}`,
        descripcion: productoPadre.descript,
        precio: precio.precio,
        cantidad: precio.cantidad,
        imagen: productoPadre.img
      };

      this.cartService.addToCart(item);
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

  agregarProducto(): void {
    this.router.navigate(['/agregar']);
  }

  verCarrito(): void {
    if (this.mesaId !== null) {
      this.router.navigate(['/carrito'], { state: { mesaId: this.mesaId } });
    } else {
      this.router.navigate(['/carrito']);
    }
  }
}
