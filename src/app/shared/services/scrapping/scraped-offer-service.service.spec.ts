import { TestBed } from '@angular/core/testing';

import { ScrapedOfferServiceService } from './scraped-offer-service.service';

describe('ScrapedOfferServiceService', () => {
  let service: ScrapedOfferServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScrapedOfferServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
