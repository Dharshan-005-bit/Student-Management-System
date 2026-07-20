import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CourseService } from '../../core/services/course.service';
import { Course } from '../../core/models/course.model';

@Component({
  selector: 'app-course-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} Course</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <div mat-dialog-content>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Course Code</mat-label>
          <input matInput formControlName="code">
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Course Name</mat-label>
          <input matInput formControlName="name">
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="3"></textarea>
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Credits</mat-label>
          <input matInput type="number" formControlName="credits">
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
export class CourseFormDialogComponent {
  form = this.fb.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    description: [''],
    credits: [3, Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<CourseFormDialogComponent>,
    private courseService: CourseService,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: Course | null
  ) {
    if (data) { this.form.patchValue(data as any); }
  }

  onSubmit(): void {
    if (this.form.invalid) { return; }
    const value = this.form.getRawValue() as Course;
    const request = this.data?.id
      ? this.courseService.update(this.data.id, value)
      : this.courseService.create(value);

    request.subscribe({
      next: () => { this.snackBar.open('Course saved', 'Close', { duration: 3000 }); this.dialogRef.close(true); },
      error: (err) => this.snackBar.open(err.error?.message || 'Save failed', 'Close', { duration: 4000 })
    });
  }
}
