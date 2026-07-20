import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { StudentService } from '../../core/services/student.service';
import { Student } from '../../core/models/student.model';

@Component({
  selector: 'app-student-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} Student</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <div mat-dialog-content>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>First Name</mat-label>
          <input matInput formControlName="firstName">
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Last Name</mat-label>
          <input matInput formControlName="lastName">
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput formControlName="email" type="email">
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Phone Number</mat-label>
          <input matInput formControlName="phoneNumber">
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Department</mat-label>
          <input matInput formControlName="department">
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Date of Birth</mat-label>
          <input matInput type="date" formControlName="dateOfBirth">
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Enrollment Date</mat-label>
          <input matInput type="date" formControlName="enrollmentDate">
        </mat-form-field>
      </div>
      <div mat-dialog-actions align="end">
        <button mat-button type="button" (click)="dialogRef.close()">Cancel</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">Save</button>
      </div>
    </form>
  `,
  styles: [`.full-width { width: 100%; margin-bottom: 4px; }`]
})
export class StudentFormDialogComponent {
  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: [''],
    department: [''],
    dateOfBirth: [''],
    enrollmentDate: ['']
  });

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<StudentFormDialogComponent>,
    private studentService: StudentService,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: Student | null
  ) {
    if (data) { this.form.patchValue(data as any); }
  }

  onSubmit(): void {
    if (this.form.invalid) { return; }
    const value = this.form.getRawValue() as Student;
    const request = this.data?.id
      ? this.studentService.update(this.data.id, value)
      : this.studentService.create(value);

    request.subscribe({
      next: () => { this.snackBar.open('Student saved', 'Close', { duration: 3000 }); this.dialogRef.close(true); },
      error: (err) => this.snackBar.open(err.error?.message || 'Save failed', 'Close', { duration: 4000 })
    });
  }
}
