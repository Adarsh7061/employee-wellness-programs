import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, NgClass } from '@angular/common';
import { forkJoin } from 'rxjs';
import { ApiService, Enrollment, Assessment } from '../../services/api';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe, NgClass],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  enrollments: Enrollment[] = [];
  assessments: Assessment[] = [];
  loading = true;
  error = '';

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    forkJoin({
      enrollments: this.api.getMyEnrollments(),
      assessments: this.api.getMyAssessments()
    }).subscribe({
      next: ({ enrollments, assessments }) => {
        this.enrollments = enrollments;
        this.assessments = assessments;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load dashboard. Make sure the backend is running.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getProgramTypeClass(type: string) { return `badge-${type}`; }
}
