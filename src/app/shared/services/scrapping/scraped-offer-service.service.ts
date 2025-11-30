import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScrapedOfferService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/scrapedoffers';

  constructor(private http: HttpClient) {}

  getAllScrapedOffers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}