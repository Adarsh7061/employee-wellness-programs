import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ApiService, Assessment } from '../../services/api';

@Component({
  selector: 'app-assessments',
  imports: [FormsModule, DatePipe],
  templateUrl: './assessments.html',
  styleUrl: './assessments.scss'
})
export class Assessments implements OnInit {
  assessments: Assessment[] = [];
  loading = true;
  showForm = false;
  submitting = false;
  error = '';
  successMsg = '';

  physicalHealthScore = 5;
  mentalHealthScore = 5;
  stressLevel = 5;
  notes = '';

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.loadAssessments(); }

  loadAssessments() {
    this.loading = true;
    this.error = '';
    this.api.getMyAssessments().subscribe({
      next: (a) => {
        this.assessments = a;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load assessments';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit() {
    this.error = '';
    this.submitting = true;
    this.api.createAssessment({
      physicalHealthScore: this.physicalHealthScore,
      mentalHealthScore: this.mentalHealthScore,
      stressLevel: this.stressLevel,
      notes: this.notes
    }).subscribe({
      next: () => {
        this.submitting = false;
        this.showForm = false;
        this.successMsg = 'Assessment saved successfully! ✅';
        this.cdr.detectChanges();
        setTimeout(() => { this.successMsg = ''; this.cdr.detectChanges(); }, 3000);
        this.resetForm();
        this.loadAssessments();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to save assessment';
        this.submitting = false;
        this.cdr.detectChanges();
      }
    });
  }

  resetForm() {
    this.physicalHealthScore = 5;
    this.mentalHealthScore = 5;
    this.stressLevel = 5;
    this.notes = '';
  }

  getOverallScore(a: Assessment) {
    return ((a.physicalHealthScore + a.mentalHealthScore + (10 - a.stressLevel)) / 3).toFixed(1);
  }
}
