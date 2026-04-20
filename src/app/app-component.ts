import { Component } from '@angular/core';
import { ListarSeriesComponent } from './series/listar-series/listar-series.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListarSeriesComponent],
  template: `<app-listar-series></app-listar-series>`
})
export class AppComponent {
  title = 'mynewapp';
}