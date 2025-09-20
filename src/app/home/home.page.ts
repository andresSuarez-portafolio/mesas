import { Component, OnInit, OnDestroy } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonButtons,
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { restaurantOutline, gridOutline, timeOutline } from 'ionicons/icons';

// Interfaces para tipado fuerte
interface Mesa {
  idm: number;
  numero_mesa: string;
  estado: 'libre' | 'ocupada';
  id_pedido: number | null;
  fecha: string | null;
  updated_at: string;
}

interface SedeMesas {
  sede_id: number;
  total: number;
  libres: number;
  ocupadas: number;
  mesas: Mesa[];
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardContent,
    IonIcon,
    IonButtons,
    CommonModule,
    RouterModule,
    IonCardTitle
],
})
export class HomePage implements OnInit, OnDestroy {
  isDark = false;
  private animationFrameId: number | null = null;

  data: SedeMesas = {
    sede_id: 1,
    total: 4,
    libres: 4,
    ocupadas: 0,
    mesas: [
      {
        idm: 1,
        numero_mesa: '1',
        estado: 'libre',
        id_pedido: null,
        fecha: '2025-08-19 20:21:00',
        updated_at: '2025-08-20T06:21:56.000000Z',
      },
      {
        idm: 2,
        numero_mesa: '2',
        estado: 'libre',
        id_pedido: null,
        fecha: null,
        updated_at: '2025-08-20T06:28:06.000000Z',
      },
      {
        idm: 3,
        numero_mesa: '3',
        estado: 'libre',
        id_pedido: null,
        fecha: null,
        updated_at: '2025-08-20T06:28:15.000000Z',
      },
      {
        idm: 4,
        numero_mesa: '4',
        estado: 'libre',
        id_pedido: null,
        fecha: null,
        updated_at: '2025-08-20T06:28:24.000000Z',
      },
    ],
  };

  constructor() {
    this.loadThemePreference();
    this.applyTheme();
    
    // This is the new part to add the icons
    addIcons({
      restaurantOutline,
      gridOutline,
      timeOutline
    });
  }

  ngOnInit(): void {
    this.animateCount(this.data.total, 1500, (val) => (this.data.total = val));
    this.animateCount(this.data.libres, 1500, (val) => (this.data.libres = val));
    this.animateCount(this.data.ocupadas, 1500, (val) => (this.data.ocupadas = val));
  }

  ngOnDestroy(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  
  private applyTheme(): void {
    const body = document.body;
    body.classList.toggle('dark-theme', this.isDark);
    body.classList.toggle('light-theme', !this.isDark);
  }

  private loadThemePreference(): void {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.isDark = savedTheme === 'dark';
    } else {
      this.isDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    }
  }

  private animateCount(target: number, duration: number, callback: (val: number) => void): void {
    let start = 0;
    const increment = target / (duration / 16);

    const step = () => {
      start += increment;
      if (start < target) {
        callback(Math.floor(start));
        this.animationFrameId = requestAnimationFrame(step);
      } else {
        callback(target);
      }
    };

    step();
  }
}
