import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { ApiService, Program } from '../../services/api';

@Component({
  selector: 'app-programs',
  imports: [RouterLink, FormsModule, NgClass],
  templateUrl: './programs.html',
  styleUrl: './programs.scss'
})
export class Programs implements OnInit {
  programs: Program[] = [];
  loading = true;
  error = '';
  filterType = '';
  search = '';

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.loadPrograms(); }

  loadPrograms() {
    this.loading = true;
    this.error = '';
    this.api.getPrograms(this.filterType || undefined, this.search || undefined).subscribe({
      next: (p) => {
        this.programs = p;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load programs. Is the backend running?';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onFilterChange() { this.loadPrograms(); }
  getTypeClass(type: string) { return `badge-${type}`; }
  formatDate(d: string | undefined) {
    if (!d) return '-';
    return new Date(d).toLocaleDateString();
  }
}
