import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AttendanceService } from '../../core/services/attendance.service';
import { StudentService } from '../../core/services/student.service';
import { CourseService } from '../../core/services/course.service';
import { Student } from '../../core/models/student.model';
import { Course } from '../../core/models/course.model';
import { Attendance, AttendancePercentage } from '../../core/models/attendance.model';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatTableModule, MatCardModule, MatSnackBarModule],
  template: `
    <div class="page-container">
      <h1>Attendance</h1>

      <mat-card>
        <h3>Mark Attendance</h3>
        <form [formGroup]="markForm" (ngSubmit)="onMark()" class="mark-form">
          <mat-form-field appearance="outline">
            <mat-label>Student</mat-label>
            <mat-select formControlName="studentId">
              <mat-option *ngFor="let s of students" [value]="s.id">{{ s.firstName }} {{ s.lastName }}</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Course</mat-label>
            <mat-select formControlName="courseId">
              <mat-option *ngFor="let c of courses" [value]="c.id">{{ c.name }}</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Date</mat-label>
            <input matInput type="date" formControlName="attendanceDate">
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Status</mat-label>
            <mat-select formControlName="status">
              <mat-option value="PRESENT">Present</mat-option>
              <mat-option value="ABSENT">Absent</mat-option>
              <mat-option value="LATE">Late</mat-option>
            </mat-select>
          </mat-form-field>

          <button mat-raised-button color="primary" type="submit" [disabled]="markForm.invalid">Mark</button>
        </form>
      </mat-card>

      <mat-card>
        <h3>Check Attendance Percentage</h3>
        <div class="mark-form">
          <mat-form-field appearance="outline">
            <mat-label>Student</mat-label>
            <mat-select [(ngModel)]="selectedStudentId" (selectionChange)="checkPercentage()">
              <mat-option *ngFor="let s of students" [value]="s.id">{{ s.firstName }} {{ s.lastName }}</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
        <div *ngIf="percentage">
          <p><strong>{{ percentage.studentName }}</strong> — {{ percentage.presentCount }} / {{ percentage.totalClasses }} classes attended
             ({{ percentage.percentage }}%)</p>
        </div>
      </mat-card>

      <mat-card *ngIf="records.length">
        <h3>Recent Records</h3>
        <table mat-table [dataSource]="records" class="full-width">
          <ng-container matColumnDef="date">
            <th mat-header-cell *matHeaderCellDef>Date</th>
            <td mat-cell *matCellDef="let r">{{ r.attendanceDate }}</td>
          </ng-container>
          <ng-container matColumnDef="course">
            <th mat-header-cell *matHeaderCellDef>Course</th>
            <td mat-cell *matCellDef="let r">{{ r.courseName }}</td>
          </ng-container>
          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Status</th>
            <td mat-cell *matCellDef="let r">{{ r.status }}</td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="['date','course','status']"></tr>
          <tr mat-row *matRowDef="let row; columns: ['date','course','status'];"></tr>
        </table>
      </mat-card>
    </div>
  `,
  styles: [`
    .mark-form { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; margin-bottom: 8px; }
    mat-card { padding: 16px; margin-bottom: 16px; }
  `]
})
export class AttendanceComponent implements OnInit {
  students: Student[] = [];
  courses: Course[] = [];
  percentage: AttendancePercentage | null = null;
  records: Attendance[] = [];
  selectedStudentId: number | null = null;

  markForm = this.fb.group({
    studentId: [null, Validators.required],
    courseId: [null, Validators.required],
    attendanceDate: [new Date().toISOString().substring(0, 10), Validators.required],
    status: ['PRESENT', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private attendanceService: AttendanceService,
    private studentService: StudentService,
    private courseService: CourseService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.studentService.getAll(0, 100).subscribe(page => this.students = page.content);
    this.courseService.getAll(0, 100).subscribe(page => this.courses = page.content);
  }

  onMark(): void {
    if (this.markForm.invalid) { return; }
    this.attendanceService.mark(this.markForm.getRawValue() as any).subscribe({
      next: () => {
        this.snackBar.open('Attendance marked', 'Close', { duration: 3000 });
        if (this.selectedStudentId) { this.loadRecords(this.selectedStudentId); }
      },
      error: (err) => this.snackBar.open(err.error?.message || 'Failed to mark attendance', 'Close', { duration: 4000 })
    });
  }

  checkPercentage(): void {
    if (!this.selectedStudentId) { return; }
    this.attendanceService.getPercentage(this.selectedStudentId).subscribe(p => this.percentage = p);
    this.loadRecords(this.selectedStudentId);
  }

  private loadRecords(studentId: number): void {
    this.attendanceService.getAllForStudent(studentId).subscribe(records => this.records = records);
  }
}
