import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { timeout, finalize } from 'rxjs/operators';
import { MedecinService, Medecin } from '../../medecin-service';
import { PatientService, Patient } from '../../patient-service';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient.html',
  styleUrl: './patient.css'
})
export class PatientComponent implements OnInit {
  patients: Patient[] = [];
  showModal = false;
  isEditing = false;
  isLoading = true;
  errorMessage = '';

  formData: Patient = { nom: '', prenom: '', telephone: '', medecin_id: 0 };
  editingId: number | null = null;
  medecins: Medecin[] = [];

  constructor(
    private patientService: PatientService,
    private medecinService: MedecinService,
    private cdr: ChangeDetectorRef   // ← ajout
  ) {}

  ngOnInit(): void {
    this.loadPatients();
    this.loadMedecins();
  }

  loadPatients(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.patientService.getAll().pipe(
      timeout(15000),
      finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();    // ← forcer mise à jour vue
      })
    ).subscribe({
      next: (data) => {
        this.patients = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.name === 'TimeoutError'
          ? 'Le serveur ne répond pas'
          : 'Erreur lors du chargement';
        this.cdr.detectChanges();
      }
    });
  }

  loadMedecins(): void {
    this.medecinService.getAll().pipe(
      timeout(15000)
    ).subscribe({
      next: (data) => {
        this.medecins = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.medecins = [];
        this.cdr.detectChanges();
      }
    });
  }

  openAddModal(): void {
    this.formData = { nom: '', prenom: '', telephone: '', medecin_id: 0 };
    this.isEditing = false;
    this.showModal = true;
  }

  openEditModal(patient: Patient): void {
    this.formData = { ...patient };
    this.editingId = patient.id!;
    this.isEditing = true;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.errorMessage = '';
  }

  savePatient(): void {
    if (this.isEditing && this.editingId) {
      this.patientService.updatePatient(this.editingId, this.formData).subscribe({
        next: () => { this.closeModal(); this.loadPatients(); },
        error: () => { this.errorMessage = 'Erreur lors de la modification'; }
      });
    } else {
      this.patientService.storePatient(this.formData).subscribe({
        next: () => { this.closeModal(); this.loadPatients(); },
        error: () => { this.errorMessage = "Erreur lors de l'ajout"; }
      });
    }
  }

  deletePatient(id: number): void {
    if (confirm('Confirmer la suppression ?')) {
      this.patientService.deletePatient(id).subscribe({
        next: () => this.loadPatients(),
        error: (err) => {
          console.error('Erreur suppression:', err.error);
          this.errorMessage = 'Erreur lors de la suppression';
        }
      });
    }
  }

  getMedecinLabel(id: number | undefined): string {
    const m = this.medecins.find(m => m.id === id);
    return m ? `Dr. ${m.nom} ${m.prenom}` : 'Inconnu';
  }
}