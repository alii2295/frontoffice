import { Component, OnInit } from '@angular/core';
import { ScrapedOfferService } from '../../shared/services/scrapping/scraped-offer-service.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-scraped-offers',
 standalone: true,
   imports: [CommonModule, HttpClientModule, FormsModule, RouterModule],
  templateUrl: './scraped-offers.component.html',
  styleUrl: './scraped-offers.component.scss'
})
export class ScrapedOffersComponent implements OnInit {
  offers: any[] = [];

  constructor(private scrapedService: ScrapedOfferService) {}

  ngOnInit() {
    this.scrapedService.getAllScrapedOffers().subscribe(data => {
      this.offers = data;
    });
  }
}
