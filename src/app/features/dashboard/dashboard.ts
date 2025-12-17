import { Component, signal } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  users = signal(120);
  orders = signal(305);

  stats = [
    { label: 'Users', value: this.users() },
    { label: 'Products', value: 85 },
    { label: 'Orders', value: this.orders() },
    { label: 'Revenue', value: '₹1.2L' },
  ];

  ngAfterViewInit() {
    new Chart('salesChart', {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{ data: [12000, 15000, 18000, 22000, 26000] }],
      },
    });

    new Chart('orderChart', {
      type: 'doughnut',
      data: {
        labels: ['Pending', 'Shipped', 'Delivered'],
        datasets: [{ data: [40, 90, 300] }],
      },
    });
  }
}
