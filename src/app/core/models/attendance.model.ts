export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE';

export interface Attendance {
  id?: number;
  studentId: number;
  studentName?: string;
  courseId: number;
  courseName?: string;
  attendanceDate: string;
  status: AttendanceStatus;
}

export interface AttendancePercentage {
  studentId: number;
  studentName: string;
  totalClasses: number;
  presentCount: number;
  percentage: number;
}
