import { Component, ChangeDetectorRef, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-feedback-form',
  imports: [FormsModule],
  templateUrl: './feedback-form.html',
  styleUrl: './feedback-form.scss'
})
export class FeedbackFormComponent {
  programId = input.required<string>();
  submitted = output<void>();

  rating = 5;
  comment = '';
  loading = false;
  error = '';
  success = '';

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  onSubmit() {
    this.error = '';
    this.success = '';
    this.loading = true;
    this.api.submitFeedback(this.programId(), this.rating, this.comment).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Feedback submitted! Thank you. ✅';
        this.comment = '';
        this.rating = 5;
        this.cdr.detectChanges();
        setTimeout(() => { this.success = ''; this.cdr.detectChanges(); }, 3000);
        this.submitted.emit();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to submit feedback';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
