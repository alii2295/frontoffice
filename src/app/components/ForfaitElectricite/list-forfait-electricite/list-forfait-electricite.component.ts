import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { ForfaitElectriciteDTO } from '../../../shared/models/Forfait-electricite/forfait-electricite.model';
import { ForfaitElectriciteService } from '../../../shared/services/forfait-electricite/forfait-electricite-service.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Fournisseur } from '../../../shared/models/Fournisseur/fournisseur.model';
import { FournisseurService } from '../../../shared/services/fournisseur/fournisseur.service';

@Component({
  selector: 'app-list-forfait-electricite',
standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HttpClientModule,
    RouterModule,
  ],  templateUrl: './list-forfait-electricite.component.html',
  styleUrl: './list-forfait-electricite.component.css'
})
export class ListForfaitElectriciteComponent implements OnInit {
  forfaits: ForfaitElectriciteDTO[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 5;
    fournisseurMap: { [id: number]: Fournisseur } = {};
  

  constructor(
    private forfaitService: ForfaitElectriciteService,
    private router: Router,
    public fournisseurService: FournisseurService
    
  ) {}

  ngOnInit(): void {
    this.loadForfaits();
  }

  loadForfaits(): void {
    this.forfaitService.getAllForfaits().subscribe({
      next: (data) => {
        this.forfaits = data;
        this.loadFournisseurs();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des forfaits', err);
      }
    });
  }

  loadFournisseurs(): void {
    this.fournisseurService.getAllFournisseurs().subscribe({
      next: (fournisseurs) => {
        this.fournisseurMap = {};
        for (const fournisseur of fournisseurs) {
          this.fournisseurMap[fournisseur.idFournisseur] = fournisseur;
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement des fournisseurs', err);
      }
    });
  }
  filteredForfaits(): ForfaitElectriciteDTO[] {
    return this.forfaits.filter(forfait =>
      forfait.nomForfait?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      forfait.fournisseurName?.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  paginatedForfaits(): ForfaitElectriciteDTO[] {
    const filtered = this.filteredForfaits();
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredForfaits().length / this.itemsPerPage) || 1;
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  previousPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }

  refreshDisplay(): void {
    this.currentPage = 1;
  }

  modifierForfait(forfait: ForfaitElectriciteDTO): void {
    this.router.navigate(['/update-forfait-electricite', forfait.idForfait]); 
  }

  supprimerForfait(forfait: ForfaitElectriciteDTO): void {
    Swal.fire({
      title: `Voulez-vous vraiment supprimer le forfait "${forfait.nomForfait}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.forfaitService.deleteForfait(forfait.idForfait).subscribe({
          next: () => {
            this.forfaits = this.forfaits.filter(f => f.idForfait !== forfait.idForfait);
            Swal.fire('Supprimé!', 'Le forfait a été supprimé.', 'success');
            if (this.paginatedForfaits().length === 0 && this.currentPage > 1) {
              this.previousPage();
            }
          },
          error: (err) => {
            console.error('Erreur lors de la suppression du forfait :', err);
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', 'error');
          }
        });
      }
    });
  }

  goToAddForfaitElectricite() {
    this.router.navigate(['/add-forfait-electricite']);
  }

  voirDetails(forfait: ForfaitElectriciteDTO): void {
    this.router.navigate(['/forfait-electricite/details', forfait.idForfait]);
  }
}