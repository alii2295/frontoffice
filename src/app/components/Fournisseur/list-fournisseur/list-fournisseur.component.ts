import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { FournisseurService } from '../../../shared/services/fournisseur/fournisseur.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { Fournisseur } from '../../../shared/models/Fournisseur/fournisseur.model';

@Component({
  selector: 'app-list-fournisseur',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './list-fournisseur.component.html'
})
export class ListFournisseurComponent implements OnInit {

  @ViewChild('fournisseursContainer') fournisseursContainer!: ElementRef;

  fournisseurs: (Fournisseur & { sanitizedLogo?: SafeResourceUrl })[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 5;

  constructor(
    private fournisseurService: FournisseurService,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.fournisseurService.getAllFournisseurs().subscribe({
      next: (data) => {
        this.fournisseurs = data.map(f => ({
          ...f,
          sanitizedLogo: this.sanitizeUrl(f.logoFournisseur)
        }));
      },
      error: (err) => {
        console.error('Erreur lors du chargement des fournisseurs :', err);
      },
    });
  }

  sanitizeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  filteredFournisseurs(): (Fournisseur & { sanitizedLogo?: SafeResourceUrl })[] {
    return this.fournisseurs.filter(f =>
      f.fournisseurName.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  paginatedFournisseurs(): (Fournisseur & { sanitizedLogo?: SafeResourceUrl })[] {
    const filtered = this.filteredFournisseurs();
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredFournisseurs().length / this.itemsPerPage) || 1;
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  previousPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }

  modifierFournisseur(fournisseur: Fournisseur): void {
    this.router.navigate(['/update-fournisseur', fournisseur.idFournisseur]);
  }

  supprimerFournisseur(fournisseur: Fournisseur): void {
    Swal.fire({
      title: `Supprimer "${fournisseur.fournisseurName}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.fournisseurService.deleteFournisseur(fournisseur.idFournisseur).subscribe({
          next: () => {
            this.fournisseurs = this.fournisseurs.filter(f => f.idFournisseur !== fournisseur.idFournisseur);
            if (this.paginatedFournisseurs().length === 0 && this.currentPage > 1) {
              this.previousPage();
            }
          },
          error: (err) => {
            console.error('Erreur lors de la suppression :', err);
          }
        });
      }
    });
  }

  goToAddFournisseur(): void {
    this.router.navigate(['/add-fournisseur']);
  }

  
scrollLeft() {
  this.fournisseursContainer.nativeElement.scrollBy({ left: -300, behavior: 'smooth' });
}

scrollRight() {
  this.fournisseursContainer.nativeElement.scrollBy({ left: 300, behavior: 'smooth' });
}
formatUrl(url: string): string {
  try {
    const { hostname } = new URL(url);
    return hostname.replace('www.', ''); // e.g. "google.com"
  } catch {
    return url;
  }
}}
