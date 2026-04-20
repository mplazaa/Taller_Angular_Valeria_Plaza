import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Serie } from '../serie';

@Component({
  selector: 'app-listar-series',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './listar-series.component.html',
  styleUrls: ['./listar-series.component.css']
})
export class ListarSeriesComponent implements OnInit {
  series: Serie[] = [];
  selectedSerie: Serie | null = null;
  promedioTemporadas: number = 0;

  private apiUrl = 'https://gist.githubusercontent.com/josejbocanegra/8490b48961a69dcd2bfd8a360256d0db/raw/34ff30dbc32392a69eb0e08453a3fc975a3890f0/series.json';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    console.log('Iniciando petición...');
    this.http.get<Serie[]>(this.apiUrl).subscribe({
      next: (data: Serie[]) => {
        console.log('Datos recibidos:', data);
        this.series = data;
        this.calcularPromedio();
      },
      error: (err: any) => console.error('Error al obtener datos:', err)
    });
  }

  calcularPromedio(): void {
    if (this.series.length === 0) { this.promedioTemporadas = 0; return; }
    const total = this.series.reduce((sum, s) => sum + s.seasons, 0);
    this.promedioTemporadas = Math.round(total / this.series.length);
  }

  seleccionarSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }
}