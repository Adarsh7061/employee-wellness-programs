import { Component, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-create-program',
  imports: [RouterLink, FormsModule, TitleCasePipe],
  templateUrl: './create-program.html',
  styleUrl: './create-program.scss'
})
export class CreateProgram {
  title = '';
  description = '';
  type = 'fitness';
  startDate = '';
  endDate = '';
  loading = false;
  error = '';
  success = '';

  types = ['fitness', 'yoga', 'nutrition', 'mental', 'challenge', 'event'];

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  onSubmit() {
    this.error = '';
    this.success = '';

    if (!this.title.trim() || !this.description.trim()) {
      this.error = 'Title and description are required';
      return;
    }
    if (!this.auth.isAdmin()) {
      this.error = 'Only admins can create programs. Please log in as admin.';
      return;
    }

    this.loading = true;
    this.api.createProgram({
      title: this.title.trim(),
      description: this.description.trim(),
      type: this.type,
      startDate: this.startDate || undefined,
      endDate: this.endDate || undefined
    }).subscribe({
      next: (res) => {
        this.loading = false;
        this.success = `Program "${res.program.title}" created successfully! Redirecting...`;
        this.cdr.detectChanges();
        setTimeout(() => this.router.navigate(['/programs', res.program._id]), 1500);
      },
      error: (err) => {
        this.error = err.error?.message || `Failed to create program (${err.status})`;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
