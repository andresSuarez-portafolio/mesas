import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonBackButton, IonList, IonItem,
  IonLabel, IonThumbnail, IonBadge, IonCard,
  IonCardContent, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { CartService, CartItem } from '../../services/cart.service';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButtons, IonBackButton, IonList, IonItem,
    IonLabel, IonThumbnail, IonBadge, IonCard,
    IonCardContent, IonButton, IonIcon
  ]
})
export class CarritoPage implements OnInit, OnDestroy {
  carrito: CartItem[] = [];
  total: number = 0;
  private cartSubscription: Subscription | undefined;

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.cartSubscription = this.cartService.cart$.subscribe(items => {
      this.carrito = items;
      this.total = this.cartService.getTotalPrice();
    });
  }

  ngOnDestroy() {
    this.cartSubscription?.unsubscribe();
  }

  incrementar(item: CartItem) {
    const updatedItem = { ...item, cantidad: item.cantidad + 1 };
    this.cartService.addToCart(updatedItem);
  }

  decrementar(item: CartItem) {
    if (item.cantidad > 1) {
      const updatedItem = { ...item, cantidad: item.cantidad - 1 };
      this.cartService.addToCart(updatedItem);
    } else {
      this.cartService.removeFromCart(item.id);
    }
  }

  finalizarCompra() {
    if (this.carrito.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    try {
      const pedido = {
        items: this.carrito,
        total: this.total,
        fecha: new Date().toISOString()
      };

      this.cartService.clearCart();

      // Marcar mesa como ocupada si hay mesaId en el estado de navegación
      const navigation = window.history.state;
      if (navigation && navigation.mesaId) {
        const event = new CustomEvent('mesaOcupada', {
          detail: { mesaId: navigation.mesaId, pedido }
        });
        window.dispatchEvent(event);
      }

      alert(`✅ Compra finalizada por un total de: $${this.total.toLocaleString()}`);
      this.router.navigate(['/home']);
    } catch (error) {
      console.error('Error al finalizar compra:', error);
      alert('Error al procesar la compra. Intente nuevamente.');
    }
  }
}
