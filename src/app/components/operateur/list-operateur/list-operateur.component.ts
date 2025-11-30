import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { OperateurService } from '../../../shared/services/operateur/operateur.service';
import { Operator } from '../../../shared/models/operateur/operator.model';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-listOperateur',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, RouterModule],
  templateUrl: './list-operateur.component.html',
  styleUrls: ['./list-operateur.component.scss']
})
export class ListOperateurComponent implements OnInit {
  @Input() serviceType!: 'mobile' | 'internet' | 'gas' | 'electricity' | null;

  @ViewChild('operatorsContainer') operatorsContainer!: ElementRef;
  
  operators: (Operator & { sanitizedLogo?: SafeResourceUrl })[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 8; // Augmenté pour mieux correspondre au design horizontal

  constructor(
    private operatorService: OperateurService,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.loadOperators();
  }

 loadOperators(): void {
  this.operatorService.getAllOperators().subscribe({
    next: (data) => {
      this.operators = data.map(op => ({
        ...op,
        sanitizedLogo: this.sanitizeUrl(op.logoOperator)
      }));
    },
    error: (err) => {
      console.error('Erreur lors du chargement des opérateurs :', err);
      Swal.fire('Erreur', 'Impossible de charger les opérateurs', 'error');
    },
  });
}

  sanitizeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  filteredOperators(): (Operator & { sanitizedLogo?: SafeResourceUrl })[] {
    return this.operators.filter(op =>
      op.operateurName.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get totalPages(): number {
    return Math.ceil(this.filteredOperators().length / this.itemsPerPage) || 1;
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  previousPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }

  scrollLeft(): void {
    this.operatorsContainer?.nativeElement.scrollBy({
      left: -300,
      behavior: 'smooth'
    });
  }

  scrollRight(): void {
    this.operatorsContainer?.nativeElement.scrollBy({
      left: 300,
      behavior: 'smooth'
    });
  }

  modifierOperator(operator: Operator): void {
    this.router.navigate(['/update-operator', operator.idOperateur]);
  }

  supprimerOperator(operator: Operator): void {
    Swal.fire({
      title: `Supprimer "${operator.operateurName}" ?`,
      text: 'Cette action est irréversible !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.operatorService.deleteOperator(operator.idOperateur).subscribe({
          next: () => {
            Swal.fire(
              'Supprimé !',
              `L'opérateur ${operator.operateurName} a été supprimé.`,
              'success'
            );
            this.loadOperators(); // Recharger les données
          },
          error: (err) => {
            console.error('Erreur lors de la suppression :', err);
            Swal.fire('Erreur', 'La suppression a échoué', 'error');
          }
        });
      }
    });
  }

  goToAddOperator(): void {
    this.router.navigate(['/add-operator']);
  }
}