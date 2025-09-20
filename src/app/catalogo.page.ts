import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CatalogoComponent } from './home/catalogo.component';

@Component({
  selector: 'app-catalogo-page',
  template: `<app-catalogo [mesaId]="mesaId"></app-catalogo>`,
  standalone: true,
  imports: [CatalogoComponent],
})
export class CatalogoPage {
  mesaId: number;
  constructor(private route: ActivatedRoute) {
    this.mesaId = Number(this.route.snapshot.paramMap.get('id'));
  }
}
