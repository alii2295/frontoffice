import { Component } from '@angular/core';
import { AssetPaths } from '../../../enums/asset-paths.enum';
import { CommonModule } from '@angular/common';
import { AppConfig } from '../../../enums/app-data';
import { Router } from '@angular/router'; // Ajoutez cette ligne

@Component({
    selector: 'app-about-me',
    standalone: true,
    imports: [
        CommonModule,
    ],
    templateUrl: './about-me.component.html',
    styleUrl: './about-me.component.scss'
})
export class AboutMeComponent {

  constructor(private router: Router) {} // Injectez le Router ici

  // Vos données existantes...
  energyProviders = [
    { name: 'Électricité', icon: 'electricity.svg', color: '#FFD700' },
    { name: 'Gaz', icon: 'gas.svg', color: '#FF6347' }
  ];

  mobileNetworks = [
    { name: '4G', icon: '4g.svg', color: '#1E90FF' },
    { name: '5G', icon: '5g.svg', color: '#32CD32' }
  ];

  internetTypes = [
    { name: 'ADSL', icon: 'adsl.svg', color: '#9370DB' },
    { name: 'Fibre', icon: 'fiber.svg', color: '#FF4500' }
  ];

  // Ajoutez cette méthode pour la navigation
  navigateToMobilePlans() {
    this.router.navigate(['/ForfaitMobile']);
  }

  navigateToGazPlans() {
    this.router.navigate(['/ForfaitGaz']);
  }

  navigateToInternetPlans() {
    this.router.navigate(['/ForfaitInternet']);
  }
}