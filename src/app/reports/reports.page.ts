import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { IndexedDBService } from '../indexed-dbservice.service';
import { Chart, registerables, ChartTypeRegistry } from 'chart.js';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.page.html',
  styleUrls: ['./reports.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
})
export class ReportsPage implements OnInit, AfterViewInit {
  @ViewChild('salesChart', { static: false }) salesChart!: ElementRef<HTMLCanvasElement>;
  chart: Chart | undefined;
  selectedChartType: keyof ChartTypeRegistry = 'doughnut'; // Default chart type
  productData: any[] = [];

  constructor(private indexedDBService: IndexedDBService) {
    Chart.register(...registerables);
  }

  ngOnInit() {}

  ngAfterViewInit() {
    this.loadProductData(); // Load the product data initially
  }

  // Load Product Data from IndexedDB
  async loadProductData() {
    const products = await this.indexedDBService.getAllProducts();
    const labels = products.map(product => product.name);
    const data = products.map(product => product.price);
    this.productData = products; // Store product data for future use
    this.renderChart(labels, data);
  }

  // Render Chart Dynamically
  renderChart(labels: string[] = [], data: number[] = []) {
    if (this.chart) {
      this.chart.destroy(); // Destroy old chart to avoid multiple charts rendering
    }

    const ctx = this.salesChart.nativeElement.getContext('2d');
    if (!ctx) {
      console.error('Canvas context not available');
      return;
    }

    // Conditionally add cutout option for doughnut charts
    const chartOptions: any = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        },
        title: {
          display: true,
          text: 'Sales Overview'
        }
      }
    };

    // Only add the cutout option for doughnut charts
    if (this.selectedChartType === 'doughnut') {
      chartOptions.cutout = '50%';
    }

    // Create the chart with dynamic chart type (e.g., doughnut, bar, line)
    this.chart = new Chart(ctx, {
      type: this.selectedChartType, // Dynamic chart type
      data: {
        labels: labels,
        datasets: [{
          label: 'Data (₹)',
          data: data,
          backgroundColor: this.generateColors(data.length),
          borderColor: 'rgba(255, 255, 255, 1)',
          borderWidth: 2
        }]
      },
      options: chartOptions
    });
  }

  // Handle Chart Type Change
  onChartTypeChange(event: any) {
    this.selectedChartType = event.target.value as keyof ChartTypeRegistry; // Ensure valid type
    const labels = this.productData.map(product => product.name);
    const data = this.productData.map(product => product.price);
    this.renderChart(labels, data);
  }

  // Generate Random Colors for the Chart
  generateColors(count: number): string[] {
    const colors = [
      'rgba(255, 99, 132, 0.7)',
      'rgba(54, 162, 235, 0.7)',
      'rgba(255, 206, 86, 0.7)',
      'rgba(75, 192, 192, 0.7)',
      'rgba(153, 102, 255, 0.7)',
      'rgba(255, 159, 64, 0.7)',
      'rgba(199, 199, 199, 0.7)'
    ];
    return Array.from({ length: count }, (_, i) => colors[i % colors.length]);
  }
}
