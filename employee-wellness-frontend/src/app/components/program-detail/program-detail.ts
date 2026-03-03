import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { ApiService, ProgramWithFeedback, Enrollment } from '../../services/api';
import { FeedbackFormComponent } from '../feedback-form/feedback-form';

@Component({
  selector: 'app-program-detail',
  imports: [RouterLink, FeedbackFormComponent, NgClass],
  templateUrl: './program-detail.html',
  styleUrl: './program-detail.scss'
})
export class ProgramDetail implements OnInit {
  program: ProgramWithFeedback | null = null;
  enrollment: Enrollment | null = null;
  loading = true;
  enrolling = false;
  error = '';
  enrollError = '';
  enrollSuccess = '';

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.api.getProgram(id).subscribe({
      next: (p) => {
        this.program = p;
        this.loading = false;
        this.cdr.detectChanges();
        this.checkEnrollment();
      },
      error: () => {
        this.loading = false;
        this.error = 'Program not found';
        this.cdr.detectChanges();
      }
    });
  }

  checkEnrollment() {
    this.api.getMyEnrollments().subscribe({
      next: (enrollments) => {
        this.enrollment = enrollments.find(e => e.program?._id === this.program?._id) || null;
        this.cdr.detectChanges();
      },
      error: () => { this.enrollment = null; this.cdr.detectChanges(); }
    });
  }

  enroll() {
    if (!this.program?._id) return;
    this.enrolling = true;
    this.enrollError = '';
    this.enrollSuccess = '';
    this.api.enroll(this.program._id).subscribe({
      next: () => {
        this.enrolling = false;
        this.enrollSuccess = 'Successfully enrolled!';
        this.cdr.detectChanges();
        this.checkEnrollment();
        setTimeout(() => { this.enrollSuccess = ''; this.cdr.detectChanges(); }, 3000);
      },
      error: (err) => {
        this.enrollError = err.error?.message || 'Enrollment failed';
        this.enrolling = false;
        this.cdr.detectChanges();
      }
    });
  }

  getTypeClass(type: string) { return `badge-${type}`; }

  formatDate(d: string | undefined) {
    if (!d) return '-';
    return new Date(d).toLocaleDateString();
  }

  reloadProgram() {
    const id = this.program?._id;
    if (!id) return;
    this.api.getProgram(id).subscribe({
      next: (p) => { this.program = p; this.cdr.detectChanges(); }
    });
  }
}
