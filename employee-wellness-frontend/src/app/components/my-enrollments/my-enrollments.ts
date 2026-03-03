import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { ApiService, Enrollment } from '../../services/api';

@Component({
  selector: 'app-my-enrollments',
  imports: [RouterLink, FormsModule, NgClass],
  templateUrl: './my-enrollments.html',
  styleUrl: './my-enrollments.scss'
})
export class MyEnrollments implements OnInit {
  enrollments: Enrollment[] = [];
  loading = true;
  error = '';
  successMsg = '';
  updatingId: string | null = null;

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.loadEnrollments(); }

  loadEnrollments() {
    this.loading = true;
    this.error = '';
    this.api.getMyEnrollments().subscribe({
      next: (e) => {
        this.enrollments = e;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load enrollments';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onProgressChange(e: Enrollment, event: Event) {
    const target = event.target as HTMLInputElement;
    this.updateProgress(e, parseInt(target.value, 10));
  }

  updateProgress(e: Enrollment, progress: number) {
    if (!e._id) return;
    this.updatingId = e._id;
    this.api.updateEnrollmentProgress(e._id, progress).subscribe({
      next: () => {
        this.updatingId = null;
        this.successMsg = 'Progress updated!';
        this.cdr.detectChanges();
        setTimeout(() => { this.successMsg = ''; this.cdr.detectChanges(); }, 2000);
        this.loadEnrollments();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to update progress';
        this.updatingId = null;
        this.cdr.detectChanges();
      }
    });
  }

  markComplete(e: Enrollment) {
    if (!e._id) return;
    this.updatingId = e._id;
    this.api.updateEnrollmentProgress(e._id, 100, 'completed').subscribe({
      next: () => {
        this.updatingId = null;
        this.successMsg = `"${e.program?.title}" marked as complete! 🎉`;
        this.cdr.detectChanges();
        setTimeout(() => { this.successMsg = ''; this.cdr.detectChanges(); }, 3000);
        this.loadEnrollments();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to mark complete';
        this.updatingId = null;
        this.cdr.detectChanges();
      }
    });
  }

  unenroll(e: Enrollment) {
    if (!e._id || !confirm('Unenroll from this program?')) return;
    this.api.unenroll(e._id).subscribe({
      next: () => {
        this.successMsg = 'Unenrolled successfully';
        this.cdr.detectChanges();
        setTimeout(() => { this.successMsg = ''; this.cdr.detectChanges(); }, 2000);
        this.loadEnrollments();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to unenroll';
        this.cdr.detectChanges();
      }
    });
  }

  getTypeClass(type: string) { return `badge-${type}`; }
}
