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
  IonButton,
  IonSelect,
  IonSelectOption
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { ProductosService } from '../../services/productos.service';

interface ProductoForm {
  nombre: string;
  descripcion: string;
  precio: number | null;
  imagen: string;
  categoria: number;
  tipoProducto: string;
}

@Component({
  selector: 'app-agregar',
  templateUrl: './agregar.page.html',
  styleUrls: ['./agregar.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar, IonIcon, IonButtons, IonBackButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonList, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonSelect, IonSelectOption
  ]
})
export class AgregarPage implements OnInit {
  producto: ProductoForm = {
    nombre: '',
    descripcion: '',
    precio: null,
    imagen: '',
    categoria: 1,
    tipoProducto: 'Entero'
  };

  isSubmitting = false;

  // Opciones para categorías
  categorias = [
    { id: 1, nombre: 'Arroz' },
    { id: 2, nombre: 'Chop Suey' },
    { id: 3, nombre: 'Entradas' },
    { id: 4, nombre: 'Bebidas' },
    { id: 5, nombre: 'Postres' }
  ];

  // Opciones para tipos de producto
  tiposProducto = [
    'Entero',
    'Mediano',
    'Cuarto',
    'Personal',
    'Grande',
    'Pequeño'
  ];

  constructor(
    private router: Router,
    private productosService: ProductosService
  ) { }

  ngOnInit() {}

  onSubmit() {
    if (this.isSubmitting) return;

    // Validaciones
    const errors = this.validarFormulario();
    if (errors.length > 0) {
      alert('❌ Errores en el formulario:\n' + errors.join('\n'));
      return;
    }

    this.isSubmitting = true;

    try {
      // Guardar producto usando el servicio
      const nuevoProducto = this.productosService.agregarProducto({
        nombre: this.producto.nombre,
        descripcion: this.producto.descripcion,
        precio: this.producto.precio!,
        imagen: this.producto.imagen,
        categoria: this.producto.categoria,
        tipoProducto: this.producto.tipoProducto
      });

      console.log('✅ Producto guardado:', nuevoProducto);

      // Mostrar mensaje de éxito
      alert(`✅ Producto "${nuevoProducto.nombre}" guardado con éxito (ID: ${nuevoProducto.id_pro})`);

      // Reiniciar formulario
      this.resetFormulario();

      // Redirigir al catálogo para ver el nuevo producto
      this.router.navigate(['/home']);

    } catch (error) {
      console.error('Error al guardar producto:', error);
      alert('❌ Error al guardar el producto. Intente nuevamente.');
    } finally {
      this.isSubmitting = false;
    }
  }

  private validarFormulario(): string[] {
    const errors: string[] = [];

    if (!this.producto.nombre.trim()) {
      errors.push('El nombre es obligatorio');
    } else if (this.producto.nombre.trim().length < 3) {
      errors.push('El nombre debe tener al menos 3 caracteres');
    }

    if (!this.producto.descripcion.trim()) {
      errors.push('La descripción es obligatoria');
    } else if (this.producto.descripcion.trim().length < 10) {
      errors.push('La descripción debe tener al menos 10 caracteres');
    }

    if (this.producto.precio === null || this.producto.precio <= 0) {
      errors.push('El precio debe ser mayor a 0');
    }

    if (!this.producto.imagen.trim()) {
      errors.push('La URL de la imagen es obligatoria');
    } else if (!this.esUrlValida(this.producto.imagen)) {
      errors.push('La URL de la imagen no es válida');
    }

    return errors;
  }

  private esUrlValida(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  private resetFormulario(): void {
    this.producto = {
      nombre: '',
      descripcion: '',
      precio: null,
      imagen: '',
      categoria: 1,
      tipoProducto: 'Entero'
    };
  }

  // Método para previsualizar imagen
  onImageUrlChange(): void {
    if (this.producto.imagen && this.esUrlValida(this.producto.imagen)) {
      console.log('🖼️ Imagen válida:', this.producto.imagen);
    }
  }
}
