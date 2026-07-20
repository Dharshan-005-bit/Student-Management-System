import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Course } from '../models/course.model';
import { Page } from '../models/page.model';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  getAll(page = 0, size = 10, sortBy = 'id', direction = 'asc', search?: string): Observable<Page<Course>> {
    let params = new HttpParams()
      .set('page', page).set('size', size).set('sortBy', sortBy).set('direction', direction);
    if (search) { params = params.set('search', search); }
    return this.http.get<Page<Course>>(this.apiUrl, { params });
  }

  getById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${id}`);
  }

  create(course: Course): Observable<Course> {
    return this.http.post<Course>(this.apiUrl, course);
  }

  update(id: number, course: Course): Observable<Course> {
    return this.http.put<Course>(`${this.apiUrl}/${id}`, course);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  assignStudents(courseId: number, studentIds: number[]): Observable<Course> {
    return this.http.post<Course>(`${this.apiUrl}/${courseId}/assign-students`, studentIds);
  }
}
