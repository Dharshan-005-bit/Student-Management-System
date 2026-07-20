import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CourseService } from '../../core/services/course.service';
import { Course } from '../../core/models/course.model';
import { CourseFormDialogComponent } from './course-form-dialog.component';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule, MatDialogModule, MatSnackBarModule],
  template: `
    <div class="page-container">
      <div class="header-row">
        <h1>Courses</h1>
        <button mat-raised-button color="primary" (click)="openForm()">
          <mat-icon>add</mat-icon> Add Course
        </button>
      </div>

      <table mat-table [dataSource]="courses" class="mat-elevation-z2 full-width">
        <ng-container matColumnDef="code">
          <th mat-header-cell *matHeaderCellDef>Code</th>
          <td mat-cell *matCellDef="let c">{{ c.code }}</td>
        </ng-container>
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>Name</th>
          <td mat-cell *matCellDef="let c">{{ c.name }}</td>
        </ng-container>
        <ng-container matColumnDef="credits">
          <th mat-header-cell *matHeaderCellDef>Credits</th>
          <td mat-cell *matCellDef="let c">{{ c.credits }}</td>
        </ng-container>
        <ng-container matColumnDef="enrolled">
          <th mat-header-cell *matHeaderCellDef>Enrolled</th>
          <td mat-cell *matCellDef="let c">{{ c.enrolledStudentCount }}</td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let c">
            <button mat-icon-button color="primary" (click)="openForm(c)"><mat-icon>edit</mat-icon></button>
            <button mat-icon-button color="warn" (click)="deleteCourse(c)"><mat-icon>delete</mat-icon></button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="columns"></tr>
        <tr mat-row *matRowDef="let row; columns: columns;"></tr>
      </table>

      <mat-paginator [length]="totalElements" [pageSize]="pageSize" [pageSizeOptions]="[5, 10, 25]"
        (page)="onPageChange($event)"></mat-paginator>
    </div>
  `,
  styles: [`
    .header-row { display: flex; justify-content: space-between; align-items: center; }
    table { width: 100%; }
  `]
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  columns = ['code', 'name', 'credits', 'enrolled', 'actions'];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;

  constructor(private courseService: CourseService, private dialog: MatDialog, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getAll(this.pageIndex, this.pageSize).subscribe(page => {
      this.courses = page.content;
      this.totalElements = page.totalElements;
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadCourses();
  }

  openForm(course?: Course): void {
    const ref = this.dialog.open(CourseFormDialogComponent, { width: '480px', data: course ?? null });
    ref.afterClosed().subscribe(result => { if (result) { this.loadCourses(); } });
  }

  deleteCourse(course: Course): void {
    if (!course.id) { return; }
    if (!confirm(`Delete ${course.name}?`)) { return; }
    this.courseService.delete(course.id).subscribe({
      next: () => { this.snackBar.open('Course deleted', 'Close', { duration: 3000 }); this.loadCourses(); },
      error: (err) => this.snackBar.open(err.error?.message || 'Delete failed', 'Close', { duration: 4000 })
    });
  }
}
