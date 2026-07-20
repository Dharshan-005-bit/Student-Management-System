import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DashboardService } from '../../core/services/dashboard.service';
import { DashboardStats } from '../../core/models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div class="page-container">
      <h1>Dashboard</h1>

      <div *ngIf="loading" class="loading"><mat-spinner></mat-spinner></div>

      <div class="stats-grid" *ngIf="!loading && stats">
        <mat-card class="stat-card">
          <mat-icon class="stat-icon">groups</mat-icon>
          <div class="stat-value">{{ stats.totalStudents }}</div>
          <div class="stat-label">Total Students</div>
        </mat-card>

        <mat-card class="stat-card">
          <mat-icon class="stat-icon">menu_book</mat-icon>
          <div class="stat-value">{{ stats.totalCourses }}</div>
          <div class="stat-label">Total Courses</div>
        </mat-card>

        <mat-card class="stat-card">
          <mat-icon class="stat-icon">insights</mat-icon>
          <div class="stat-value">{{ stats.averageAttendancePercentage }}%</div>
          <div class="stat-label">Avg Attendance</div>
        </mat-card>

        <mat-card class="stat-card">
          <mat-icon class="stat-icon">event_available</mat-icon>
          <div class="stat-value">{{ stats.todaysPresentCount }} / {{ stats.todaysAbsentCount }}</div>
          <div class="stat-label">Present / Absent Today</div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-top: 16px; }
    .stat-card { text-align: center; padding: 24px; }
    .stat-icon { font-size: 36px; height: 36px; width: 36px; color: #3f51b5; }
    .stat-value { font-size: 28px; font-weight: 600; margin-top: 8px; }
    .stat-label { color: #666; margin-top: 4px; }
    .loading { display: flex; justify-content: center; padding: 48px; }
  `]
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  loading = true;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe({
      next: (stats) => { this.stats = stats; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
