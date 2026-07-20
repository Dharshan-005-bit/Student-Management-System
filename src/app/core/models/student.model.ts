export interface Student {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  department?: string;
  enrollmentDate?: string;
  courseIds?: number[];
}
