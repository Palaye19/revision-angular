import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedecinService, Medecin } from '../../medecin-service';
import { PatientService, Patient } from '../../patient-service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  totalMedecins = 0;
  totalPatients = 0;
  totalConsultations = 156;

  constructor(
    private medecinService: MedecinService,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.medecinService.getAll().subscribe({
      next: (data: Medecin[]) => { this.totalMedecins = data.length; },
      error: () => { this.totalMedecins = 0; }
    });

    this.patientService.getAll().subscribe({
      next: (data: Patient[]) => { this.totalPatients = data.length; },
      error: () => { this.totalPatients = 0; }
    });
  }
}
