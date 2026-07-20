import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { StudentService } from '../../core/services/student.service';
import { Student } from '../../core/models/student.model';
import { StudentFormDialogComponent } from './student-form-dialog.component';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatDialogModule, MatSnackBarModule],
  template: `
    <div class="page-container">
      <div class="header-row">
        <h1>Students</h1>
        <button mat-raised-button color="primary" (click)="openForm()">
          <mat-icon>add</mat-icon> Add Student
        </button>
      </div>

      <mat-form-field appearance="outline" class="search-field">
        <mat-label>Search students</mat-label>
        <input matInput [(ngModel)]="searchTerm" (ngModelChange)="onSearch()" placeholder="Name or email">
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>

      <table mat-table [dataSource]="students" class="mat-elevation-z2 full-width">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>Name</th>
          <td mat-cell *matCellDef="let s">{{ s.firstName }} {{ s.lastName }}</td>
        </ng-container>
        <ng-container matColumnDef="email">
          <th mat-header-cell *matHeaderCellDef>Email</th>
          <td mat-cell *matCellDef="let s">{{ s.email }}</td>
        </ng-container>
        <ng-container matColumnDef="department">
          <th mat-header-cell *matHeaderCellDef>Department</th>
          <td mat-cell *matCellDef="let s">{{ s.department }}</td>
        </ng-container>
        <ng-container matColumnDef="phone">
          <th mat-header-cell *matHeaderCellDef>Phone</th>
          <td mat-cell *matCellDef="let s">{{ s.phoneNumber }}</td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let s">
            <button mat-icon-button color="primary" (click)="openForm(s)"><mat-icon>edit</mat-icon></button>
            <button mat-icon-button color="warn" (click)="deleteStudent(s)"><mat-icon>delete</mat-icon></button>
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
    .search-field { width: 320px; margin-bottom: 12px; }
    table { width: 100%; }
  `]
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  columns = ['name', 'email', 'department', 'phone', 'actions'];
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  searchTerm = '';
  private searchTimeout: any;

  constructor(private studentService: StudentService, private dialog: MatDialog, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAll(this.pageIndex, this.pageSize, 'id', 'asc', this.searchTerm || undefined)
      .subscribe(page => {
        this.students = page.content;
        this.totalElements = page.totalElements;
      });
  }

  onSearch(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => { this.pageIndex = 0; this.loadStudents(); }, 350);
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadStudents();
  }

  openForm(student?: Student): void {
    const ref = this.dialog.open(StudentFormDialogComponent, { width: '480px', data: student ?? null });
    ref.afterClosed().subscribe(result => {
      if (result) { this.loadStudents(); }
    });
  }

  deleteStudent(student: Student): void {
    if (!student.id) { return; }
    if (!confirm(`Delete ${student.firstName} ${student.lastName}?`)) { return; }
    this.studentService.delete(student.id).subscribe({
      next: () => { this.snackBar.open('Student deleted', 'Close', { duration: 3000 }); this.loadStudents(); },
      error: (err) => this.snackBar.open(err.error?.message || 'Delete failed', 'Close', { duration: 4000 })
    });
  }
}
