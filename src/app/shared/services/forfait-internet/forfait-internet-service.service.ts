import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { ForfaitInternetDTO } from '../../models/Forfait-internet/forfait-internet.model';

@Injectable({
  providedIn: 'root'
})
export class ForfaitInternetService {

  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/forfait_internet';

  constructor(private http: HttpClient) {}

  getAllForfaits(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getForfaitById(id: number): Observable<ForfaitInternetDTO> {
    if (!id || isNaN(id)) {
      return throwError(() => new Error('ID invalide'));
    }

    return this.http.get<ForfaitInternetDTO>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.error('Erreur API:', error);
        return throwError(() => error);
      })
    );
  }

  createForfait(forfaitData: any): Observable<any> {
    const payload = this.transformForfaitData(forfaitData);

    return this.http.post(this.apiUrl, payload).pipe(
      catchError(error => {
        console.error('Erreur lors de la création du forfait:', error);
        return throwError(() => error);
      })
    );
  }

  private transformForfaitData(data: any): any {
    return {
      ...data,
      typesForfait: data.selectedTypesForfait?.map((id: number) => ({ id })) || []
    };
  }

  updateForfait(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  deleteForfait(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
