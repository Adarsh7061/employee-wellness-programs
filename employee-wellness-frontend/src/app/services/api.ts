import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ── Auth ──────────────────────────────────────────────
  login(email: string, password: string) {
    return this.http.post<{ user: User }>(`${this.baseUrl}/users/login`, { email, password });
  }

  register(data: { name: string; email: string; password: string; role?: string }) {
    return this.http.post<{ user: User }>(`${this.baseUrl}/users/register`, data);
  }

  getProfile() {
    return this.http.get<User>(`${this.baseUrl}/users/profile`);
  }

  // ── Programs ──────────────────────────────────────────
  getPrograms(type?: string, search?: string) {
    const params: Record<string, string> = {};
    if (type) params['type'] = type;
    if (search) params['search'] = search;
    return this.http.get<Program[]>(`${this.baseUrl}/programs`, { params });
  }

  getProgram(id: string) {
    return this.http.get<ProgramWithFeedback>(`${this.baseUrl}/programs/${id}`);
  }

  createProgram(data: Partial<Program>) {
    return this.http.post<{ program: Program }>(`${this.baseUrl}/programs`, data);
  }

  updateProgram(id: string, data: Partial<Program>) {
    return this.http.patch<{ program: Program }>(`${this.baseUrl}/programs/${id}`, data);
  }

  deleteProgram(id: string) {
    return this.http.delete(`${this.baseUrl}/programs/${id}`);
  }

  // ── Enrollments ───────────────────────────────────────
  enroll(programId: string) {
    return this.http.post<{ enrollment: Enrollment }>(
      `${this.baseUrl}/enrollments/program/${programId}`, {}
    );
  }

  getMyEnrollments() {
    return this.http.get<Enrollment[]>(`${this.baseUrl}/enrollments/my-enrollments`);
  }

  updateEnrollmentProgress(enrollmentId: string, progress: number, status?: string) {
    const body: Record<string, unknown> = { progressPercentage: progress };
    if (status) body['status'] = status;
    return this.http.patch<{ enrollment: Enrollment }>(
      `${this.baseUrl}/enrollments/${enrollmentId}`, body
    );
  }

  unenroll(enrollmentId: string) {
    return this.http.delete(`${this.baseUrl}/enrollments/${enrollmentId}`);
  }

  // ── Assessments ───────────────────────────────────────
  createAssessment(data: {
    physicalHealthScore: number;
    mentalHealthScore: number;
    stressLevel: number;
    notes?: string;
  }) {
    return this.http.post<{ assessment: Assessment }>(`${this.baseUrl}/assessments`, data);
  }

  getMyAssessments() {
    return this.http.get<Assessment[]>(`${this.baseUrl}/assessments`);
  }

  // ── Feedback ──────────────────────────────────────────
  submitFeedback(programId: string, rating: number, comment?: string) {
    return this.http.post<{ feedback: Feedback }>(
      `${this.baseUrl}/feedback/program/${programId}`, { rating, comment }
    );
  }

  getProgramFeedback(programId: string) {
    return this.http.get<{
      feedbacks: Feedback[];
      averageRating: number | null;
      totalReviews: number;
    }>(`${this.baseUrl}/feedback/program/${programId}`);
  }
}

export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  role: 'employee' | 'admin';
}
export interface Program {
  _id?: string;
  title: string;
  description: string;
  type: string;
  startDate?: string;
  endDate?: string;
  createdBy?: User;
}
export interface ProgramWithFeedback extends Program {
  feedbacks?: Feedback[];
  averageRating?: number | null;
  totalReviews?: number;
}
export interface Enrollment {
  _id?: string;
  user?: User;
  program?: Program;
  status: 'enrolled' | 'completed';
  progressPercentage: number;
}
export interface Assessment {
  _id?: string;
  user?: User;
  physicalHealthScore: number;
  mentalHealthScore: number;
  stressLevel: number;
  notes?: string;
  createdAt?: string;
}
export interface Feedback {
  _id?: string;
  user?: User;
  program?: Program;
  rating: number;
  comment?: string;
  createdAt?: string;
}
