import { Component, OnInit, OnDestroy } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonButton,
  IonInput,
  IonItem,
  IonFooter,
  IonLabel
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import {
  restaurantOutline,
  gridOutline,
  timeOutline,
  add,
  remove,
  addCircleOutline,
} from 'ionicons/icons';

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
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonIcon,
    IonButton,
    IonInput,
    IonItem,
    IonFooter,
    IonLabel,
    CommonModule,
    RouterModule,
    FormsModule,
  ],
})
export class HomePage implements OnInit, OnDestroy {
  isDark = false;
  private animationFrameIds: number[] = [];
  numeroMesaInput: string = '';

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

  private mesaOcupadaHandler = (event: any) => {
    const { mesaId, pedido } = event.detail;
    this.occupyMesa(mesaId);
    const mesa = this.data.mesas.find((m) => m.idm === mesaId);
    if (mesa) {
      mesa.id_pedido = pedido;
    }
  };

  constructor() {
    this.loadThemePreference();
    this.applyTheme();

    addIcons({
      restaurantOutline,
      gridOutline,
      timeOutline,
      add,
      remove,
      addCircleOutline,
    });
  }

  occupyMesa(mesaId: number): void {
    const mesa = this.data.mesas.find((m) => m.idm === mesaId);
    if (mesa && mesa.estado === 'libre') {
      mesa.estado = 'ocupada';
      this.data.libres--;
      this.data.ocupadas++;
      mesa.fecha = new Date().toISOString();
    }
  }

  freeMesa(mesaId: number): void {
    const mesa = this.data.mesas.find((m) => m.idm === mesaId);
    if (mesa && mesa.estado === 'ocupada') {
      mesa.estado = 'libre';
      this.data.libres++;
      this.data.ocupadas--;
      mesa.fecha = null;
      mesa.id_pedido = null;
    }
  }

  ngOnInit(): void {
    // Animar contadores de forma optimizada
    this.animateCounters();

    // Agregar event listener correctamente
    window.addEventListener('mesaOcupada', this.mesaOcupadaHandler);
  }

  ngOnDestroy(): void {
    // Limpiar todas las animaciones
    this.animationFrameIds.forEach(id => cancelAnimationFrame(id));
    this.animationFrameIds = [];

    // Remover event listener correctamente
    window.removeEventListener('mesaOcupada', this.mesaOcupadaHandler);
  }

  addMesaPorNumero(): void {
    const numeroMesa = this.numeroMesaInput.trim();

    if (!numeroMesa) {
      alert('Por favor, ingrese un número de mesa.');
      return;
    }

    if (!/^\d+$/.test(numeroMesa)) {
      alert('El número de mesa debe ser numérico.');
      return;
    }

    const mesaExistente = this.data.mesas.find((m) => m.numero_mesa === numeroMesa);
    if (mesaExistente) {
      alert(`La mesa número ${numeroMesa} ya existe.`);
      return;
    }

    const newId = this.data.mesas.length > 0
      ? Math.max(...this.data.mesas.map((m) => m.idm)) + 1
      : 1;

    const newMesa: Mesa = {
      idm: newId,
      numero_mesa: numeroMesa,
      estado: 'libre',
      id_pedido: null,
      fecha: null,
      updated_at: new Date().toISOString(),
    };

    this.data.mesas.push(newMesa);
    this.data.total++;
    this.data.libres++;
    this.numeroMesaInput = '';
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

  private animateCounters(): void {
    const targets = [
      { value: this.data.total, setter: (val: number) => this.data.total = val },
      { value: this.data.libres, setter: (val: number) => this.data.libres = val },
      { value: this.data.ocupadas, setter: (val: number) => this.data.ocupadas = val }
    ];

    targets.forEach(({ value, setter }) => {
      this.animateCount(value, 1500, setter);
    });
  }

  private animateCount(
    target: number,
    duration: number,
    callback: (val: number) => void
  ): void {
    let start = 0;
    const increment = target / (duration / 16);
    let animationId: number;

    const step = () => {
      start += increment;
      if (start < target) {
        callback(Math.floor(start));
        animationId = requestAnimationFrame(step);
        this.animationFrameIds.push(animationId);
      } else {
        callback(target);
      }
    };

    step();
  }
}
