import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrapedOffersComponent } from './scraped-offers.component';

describe('ScrapedOffersComponent', () => {
  let component: ScrapedOffersComponent;
  let fixture: ComponentFixture<ScrapedOffersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrapedOffersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScrapedOffersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
