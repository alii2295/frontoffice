import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  ForfaitGazDTO,
  OptionTarifaireGaz,
  OrigineEnergie,
  ServiceInclus,
  TypeTarif,
} from '../../../shared/models/Forfait-gaz/forfait-gaz.model';
import { TypeForfaitGazDTO } from '../../../shared/models/type-forfait-gaz/type-forfait-gaz.model';
import { ForfaitGazService } from '../../../shared/services/forfait-gaz/forfait-gaz-service.service';
import { TypeForfaitGazService } from '../../../shared/services/type-forfait-gaz/type-forfait-gaz-service.service';

@Component({
  selector: 'app-add-forfait-gaz',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-forfait-gaz.component.html',
  styleUrls: ['./add-forfait-gaz.component.css']
})
export class AddForfaitGazComponent implements OnInit {
  forfaitForm: FormGroup;
  typesForfait: TypeForfaitGazDTO[] = [];
  typeTarifs = Object.values(TypeTarif);
  optionsTarifaires = Object.values(OptionTarifaireGaz);
  originesEnergie = Object.values(OrigineEnergie);
  servicesInclus = Object.values(ServiceInclus);

  constructor(
    private fb: FormBuilder,
    private forfaitGazService: ForfaitGazService,
    private typeForfaitGazService: TypeForfaitGazService,
    public router: Router
  ) {
    this.forfaitForm = this.fb.group({
      nomForfait: ['', [Validators.required, Validators.maxLength(100)]],
      fournisseurId: [null, [Validators.required, Validators.min(1)]],
      fournisseurName: ['', [Validators.required, Validators.maxLength(50)]],
      typeTarif: [TypeTarif.TARIF_FIXE, Validators.required],
      puissanceSouscrite: [0, [Validators.required, Validators.min(0)]],
      prixKWh: [0, [Validators.required, Validators.min(0)]],
      prixAbonnementMensuel: [0, [Validators.required, Validators.min(0)]],
      optionTarifaire: [OptionTarifaireGaz.OPTION_STANDARD, Validators.required],
      estEngagement: [false],
      dureeEngagement: [0],
      estIndexe: [false],
      indiceIndexation: [0],
      origineEnergie: [OrigineEnergie.MIXTE, Validators.required],
      servicesInclus: [[]],
      biogazPercentage: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      isPromotionActive: [false],
      prixKWhPromotionnel: [0],
      promotionDurationMonths: [0],
      summary: ['', Validators.maxLength(500)],
      visibility: [true],
      typesForfait: [[]]
    });
  }

  ngOnInit(): void {
    this.loadTypesForfait();
    this.setupConditionalValidators();
  }

  private setupConditionalValidators(): void {
    // Engagement validators
    this.forfaitForm.get('estEngagement')?.valueChanges.subscribe((withEngagement) => {
      const dureeControl = this.forfaitForm.get('dureeEngagement');
      if (withEngagement) {
        dureeControl?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        dureeControl?.clearValidators();
        dureeControl?.setValue(0);
      }
      dureeControl?.updateValueAndValidity();
    });

    // Indexation validators
    this.forfaitForm.get('estIndexe')?.valueChanges.subscribe((isIndexed) => {
      const indiceControl = this.forfaitForm.get('indiceIndexation');
      if (isIndexed) {
        indiceControl?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        indiceControl?.clearValidators();
        indiceControl?.setValue(0);
      }
      indiceControl?.updateValueAndValidity();
    });

    // Promotion validators
    this.forfaitForm.get('isPromotionActive')?.valueChanges.subscribe((isPromo) => {
      const prixPromoControl = this.forfaitForm.get('prixKWhPromotionnel');
      const dureePromoControl = this.forfaitForm.get('promotionDurationMonths');
      
      if (isPromo) {
        prixPromoControl?.setValidators([Validators.required, Validators.min(0)]);
        dureePromoControl?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        prixPromoControl?.clearValidators();
        prixPromoControl?.setValue(0);
        dureePromoControl?.clearValidators();
        dureePromoControl?.setValue(0);
      }
      prixPromoControl?.updateValueAndValidity();
      dureePromoControl?.updateValueAndValidity();
    });
  }

  loadTypesForfait(): void {
    this.typeForfaitGazService.getAllTypes().subscribe({
      next: (types) => this.typesForfait = types,
      error: (err) => console.error('Erreur chargement types forfait:', err)
    });
  }

  onServiceChange(event: any): void {
    const value = event.target.value as ServiceInclus;
    const checked = event.target.checked;
    const current = this.forfaitForm.get('servicesInclus')?.value as ServiceInclus[] || [];

    if (checked) {
      this.forfaitForm.get('servicesInclus')?.setValue([...current, value]);
    } else {
      this.forfaitForm.get('servicesInclus')?.setValue(current.filter(v => v !== value));
    }
  }

  toggleTypeForfait(type: TypeForfaitGazDTO): void {
    const currentTypes = this.forfaitForm.get('typesForfait')?.value as TypeForfaitGazDTO[] || [];
    const index = currentTypes.findIndex(t => t.id === type.id);

    if (index >= 0) {
      currentTypes.splice(index, 1);
    } else {
      currentTypes.push({ id: type.id, name: type.name, description: type.description });
    }

    this.forfaitForm.get('typesForfait')?.setValue(currentTypes);
  }

  onSubmit(): void {
    if (this.forfaitForm.valid) {
      const formData = this.forfaitForm.value;
      // Clean up data before sending
      if (!formData.estEngagement) formData.dureeEngagement = 0;
      if (!formData.estIndexe) formData.indiceIndexation = 0;
      if (!formData.isPromotionActive) {
        formData.prixKWhPromotionnel = 0;
        formData.promotionDurationMonths = 0;
      }

      this.forfaitGazService.createForfait(formData).subscribe({
        next: () => {
          alert('Forfait créé avec succès!');
          this.router.navigate(['/forfaits-gaz']);
        },
        error: (err) => {
          console.error('Erreur:', err);
          alert(`Erreur lors de la création du forfait: ${err.error?.message || err.message}`);
        }
      });
    } else {
      // Mark all fields as touched to show validation messages
      this.forfaitForm.markAllAsTouched();
    }
  }

  isTypeSelected(typeId: number): boolean {
  const selectedTypes = this.forfaitForm.get('typesForfait')?.value;
  return Array.isArray(selectedTypes) && selectedTypes.some((t: any) => t.id === typeId);
}
}