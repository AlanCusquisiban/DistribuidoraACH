import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';
import { Ventaservice } from '../../services/ventaservice';
import { Pagoservice } from '../../services/pagoservice';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit, OnDestroy {
  private ventaservice = inject(Ventaservice);
  private pagoservice = inject(Pagoservice);
  resumen = signal<any>(null);
  graficos: Chart[] = [];

  azul = "#2a78d6";
  colores = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#6250d6", "#e34948"];

  ngOnInit(): void {
    Chart.defaults.font.family = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
    Chart.defaults.color = "#52514e";

    this.ventaservice.resumen().subscribe({
      next: (data) => {
        this.resumen.set(data);
        setTimeout(() => {
          this.graficoColegios(data.ventasPorColegio);
          this.graficoStock(data.inventarioCentral);
        });
      },
      error: (err) => {
        console.log(err.message);
      }
    });

    this.pagoservice.lista().subscribe({
      next: (data) => {
        let porMetodo: any = {};
        for (let p of data) {
          porMetodo[p.metodoPago] = (porMetodo[p.metodoPago] ?? 0) + Number(p.monto);
        }
        setTimeout(() => {
          this.graficoMetodos(porMetodo);
        });
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  ngOnDestroy(): void {
    for (let g of this.graficos) {
      g.destroy();
    }
  }

  opcionesBarra(prefijo: string) {
    return {
      indexAxis: 'y' as const,
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx: any) => prefijo + Number(ctx.parsed.x).toLocaleString("es-PE", { minimumFractionDigits: prefijo == "" ? 0 : 2 })
          }
        }
      },
      scales: {
        x: { beginAtZero: true, grid: { color: "#ecebe8" }, border: { display: false } },
        y: { grid: { display: false } }
      }
    };
  }

  graficoColegios(ventasPorColegio: any) {
    let nombres = Object.keys(ventasPorColegio);
    let montos = nombres.map(n => Number(ventasPorColegio[n]));
    let canvas = document.getElementById("graficoColegios") as HTMLCanvasElement;
    if (canvas == null) {
      return;
    }
    this.graficos.push(new Chart(canvas, {
      type: 'bar',
      data: {
        labels: nombres,
        datasets: [{ label: "Ingresos (S/)", data: montos, backgroundColor: this.azul, borderRadius: 4, maxBarThickness: 28 }]
      },
      options: this.opcionesBarra("S/ ")
    }));
  }

  graficoStock(inventario: any[]) {
    let libros = inventario.map(i => i.texto.titulo);
    let stock = inventario.map(i => i.stockActual);
    let canvas = document.getElementById("graficoStock") as HTMLCanvasElement;
    if (canvas == null) {
      return;
    }
    this.graficos.push(new Chart(canvas, {
      type: 'bar',
      data: {
        labels: libros,
        datasets: [{ label: "Unidades", data: stock, backgroundColor: this.azul, borderRadius: 4, maxBarThickness: 28 }]
      },
      options: this.opcionesBarra("")
    }));
  }

  graficoMetodos(porMetodo: any) {
    let metodos = Object.keys(porMetodo);
    let montos = metodos.map(m => porMetodo[m]);
    let canvas = document.getElementById("graficoMetodos") as HTMLCanvasElement;
    if (canvas == null) {
      return;
    }
    this.graficos.push(new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: metodos,
        datasets: [{ data: montos, backgroundColor: this.colores.slice(0, metodos.length), borderColor: "#ffffff", borderWidth: 2 }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "60%",
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: (ctx: any) => ctx.label + ": S/ " + Number(ctx.parsed).toLocaleString("es-PE", { minimumFractionDigits: 2 })
            }
          }
        }
      }
    }));
  }
}
