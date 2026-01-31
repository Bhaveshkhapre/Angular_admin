import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, Chart, registerables } from 'chart.js';

import { TaskService, Task } from '../services/task.service';

Chart.register(...registerables);

/* ===== CENTER TEXT PLUGIN ===== */
Chart.register({
  id: 'centerText',
  afterDraw(chart) {
    const { ctx } = chart;
    const dataset = chart.data.datasets[0];
    if (!dataset?.data?.length) return;

    const total = (dataset.data as number[]).reduce((a, b) => a + b, 0);
    const meta = chart.getDatasetMeta(0).data[0];
    if (!meta) return;

    ctx.save();
    ctx.font = 'bold 28px Arial';
    ctx.fillStyle = '#0b2c4d';
    ctx.textAlign = 'center';
    ctx.fillText(total.toString(), meta.x, meta.y - 6);

    ctx.font = '14px Arial';
    ctx.fillStyle = '#7a7a7a';
    ctx.fillText('Total', meta.x, meta.y + 16);
    ctx.restore();
  }
});


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    BaseChartDirective
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  /* ================= TABLE ================= */
  displayedColumns: string[] = [
  'id',
  'customerName',
  'gender',
  'mobileNo',
  'emailId',
  'language',
  'preferredTime',
  'status'
];

  dataSource: Task[] = [];
  filteredData: Task[] = [];
  pagedData: Task[] = [];

  pageSize = 10;
  pageIndex = 0;

  /* ================= DONUT ================= */
  donutType: 'doughnut' = 'doughnut';

  donutData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Completed', 'WIP', 'Pending', 'Rescheduled'],
    datasets: [{
      data: [0, 0, 0, 0],
      backgroundColor: ['#34c38f', '#fcb92c', '#f46a6a', '#4a90e2'],
      borderWidth: 0
    }]
  };

  donutOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
         labels: {
        usePointStyle: true,
        boxWidth: 8,      // 👈 small dot
        boxHeight: 8,
        padding: 14,
        font: {
          size: 11        // 👈 small text
        }
      }
      },
      tooltip: { enabled: false }
    }
  };

  /* ================= BAR ================= */
  barType: 'bar' = 'bar';

 taskBarData: ChartConfiguration<'bar'>['data'] = {
  labels: ['Campaigns', 'Opportunities', 'Missed Call'],
  datasets: [
    {
      label: 'Open',
      data: [10, 30, 30],          // 👈 inside bar
      backgroundColor: '#e24a55',
      borderRadius: 6
    }
  ]
};

taskBarOptions: ChartConfiguration<'bar'>['options'] = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { enabled: false }
  },
  scales: {
    x: {
      grid: { display: false }
    },
    y: {
      beginAtZero: true,
      max: 100,
      ticks: { display: false },
      grid: { display: false }
    }
  }
};

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
  this.taskService.getTasks().subscribe((tasks: Task[]) => {
    this.dataSource = tasks;
    this.filteredData = [...tasks];
    this.updatePagination();
    this.updateCharts();
  });
}

  /* ================= SEARCH ================= */
  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value.toLowerCase();

    this.filteredData = this.dataSource.filter(task =>
      task.customerName.toLowerCase().includes(value)
    );

    this.pageIndex = 0;
    this.updatePagination();
    this.updateCharts();
  }

  /* ================= PAGINATION ================= */
  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updatePagination();
  }

  private updatePagination(): void {
    const start = this.pageIndex * this.pageSize;
    this.pagedData = this.filteredData.slice(start, start + this.pageSize);
  }

  /* ================= CHART UPDATE ================= */
  private updateCharts(): void {
    const completed = this.filteredData.filter(t => t.status === 'Completed').length;
    const wip = this.filteredData.filter(t => t.status === 'WIP').length;
    const pending = this.filteredData.filter(t => t.status === 'Pending').length;
    const rescheduled = this.filteredData.filter(t => t.status === 'Rescheduled').length;

    const values = [completed, wip, pending, rescheduled];

    this.donutData.datasets[0].data = values;
    this.taskBarData.datasets[0].data = values;
  }
}
