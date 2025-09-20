import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonBackButton, IonList, IonItem,
  IonLabel, IonThumbnail, IonBadge, IonCard,
  IonCardContent, IonButton, IonIcon
} from '@ionic/angular/standalone';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  cantidad: number;
  imagen?: string;
}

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
export class CarritoPage {
  carrito: Producto[] = [
    { id: 1, nombre: 'Mediano', descripcion: 'Delicioso arroz', precio: 30000, cantidad: 1, imagen: 'assets/bamboo.png' },
    { id: 2, nombre: 'Cuarto', descripcion: 'Porción pequeña', precio: 20000, cantidad: 0, imagen: 'assets/bamboo.png' },
    { id: 3, nombre: 'Entero', descripcion: 'Para toda la familia', precio: 50000, cantidad: 0, imagen: 'assets/bamboo.png' },
  ];

  // Aumentar cantidad
  incrementar(item: Producto) {
    item.cantidad++;
  }

  // Disminuir cantidad
  decrementar(item: Producto) {
    if (item.cantidad > 0) {
      item.cantidad--;
    }
  }

  // Calcular total
  calcularTotal() {
    return this.carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  }

  finalizarCompra() {
    alert('Compra finalizada por un total de: $' + this.calcularTotal());
  }
}
