import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { timeout, finalize } from 'rxjs/operators';
import { Medecin, MedecinService } from '../../medecin-service';

@Component({
  selector: 'app-medecin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medecin.html',
  styleUrls: ['./medecin.css']
})
export class MedecinComponent implements OnInit {
  medecins: Medecin[] = [];
  showModal = false;
  isEditing = false;
  isLoading = true;
  errorMessage = '';

  formData: Medecin = { nom: '', prenom: '', specialite: '' };
  editingId: number | null = null;

  constructor(
    private medecinservice: MedecinService,
    private cdr: ChangeDetectorRef  
  ) {}

  ngOnInit(): void {
    this.loadMedecins();
  }

  loadMedecins(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.medecinservice.getAll().pipe(
      timeout(15000),
      finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();    // ← forcer la mise à jour de la vue
      })
    ).subscribe({
      next: (data) => {
        this.medecins = data;
        this.cdr.detectChanges();    // ← forcer aussi après réception des données
      },
      error: (err) => {
        console.error('Erreur GET médecins:', err);
        this.errorMessage = err.name === 'TimeoutError'
          ? 'Le serveur ne répond pas'
          : `Erreur: ${err.status} ${err.message}`;
        this.cdr.detectChanges();    // ← et en cas d'erreur
      }
    });
  }

  openAddModal(): void {
    this.formData = { nom: '', prenom: '', specialite: '' };
    this.isEditing = false;
    this.showModal = true;
  }

  openEditModal(medecin: Medecin): void {
    this.formData = { ...medecin };
    this.editingId = medecin.id!;
    this.isEditing = true;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.errorMessage = '';
  }

  savemedecin(): void {
    if (this.isEditing && this.editingId) {
      this.medecinservice.update(this.editingId, this.formData).subscribe({
        next: () => { this.closeModal(); this.loadMedecins(); },
        error: (err) => { 
          console.error('Erreur update:', err);
          this.errorMessage = 'Erreur lors de la modification'; 
        }
      });
    } else {
      this.medecinservice.create(this.formData).subscribe({
        next: () => { 
          this.closeModal();
          this.loadMedecins();
        },
        error: (err) => { 
          console.error('Erreur create:', err);
          this.errorMessage = "Erreur lors de l'ajout"; 
        }
      });
    }
  }

  deleteMedecin(id: number): void {
    if (confirm('Confirmer la suppression ?')) {
      this.medecinservice.delete(id).subscribe({
        next: () => this.loadMedecins(),
        error: () => { this.errorMessage = 'Erreur lors de la suppression'; }
      });
    }
  }
}