import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonIcon, 
  IonButtons, 
  IonBackButton, 
  IonCard, 
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-agregar',
  templateUrl: './agregar.page.html',
  styleUrls: ['./agregar.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar, IonIcon, IonButtons, IonBackButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonList, IonItem, IonLabel, IonInput, IonTextarea, IonButton
  ]
})
export class AgregarPage implements OnInit {

  producto = {
    nombre: '',
    descripcion: '',
    precio: null,
    imagen: ''
  };

  constructor() { }

  ngOnInit() {}

  onSubmit() {
    console.log('Producto agregado:', this.producto);
    alert('✅ Producto guardado con éxito');

    // Reiniciar formulario
    this.producto = {
      nombre: '',
      descripcion: '',
      precio: null,
      imagen: ''
    };
  }
}
