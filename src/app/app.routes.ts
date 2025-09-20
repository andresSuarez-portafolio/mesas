import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'catalogo/:id',
    loadComponent: () => import('./catalogo.page').then((m) => m.CatalogoPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'agregar',
    loadComponent: () => import('./home/agregar/agregar.page').then( m => m.AgregarPage)
  },
  {
    path: 'carrito',
    loadComponent: () => import('./home/carrito/carrito.page').then( m => m.CarritoPage)
  },
];
