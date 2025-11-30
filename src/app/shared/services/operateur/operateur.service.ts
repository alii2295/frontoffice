import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Operator } from '../../models/operateur/operator.model';

@Injectable({
  providedIn: 'root'
})
export class OperateurService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/operators';

  constructor(private http: HttpClient) {}

  createOperator(dto: Operator): Observable<Operator> {
    return this.http.post<Operator>(this.apiUrl, dto).pipe(
      catchError(this.handleError)
    );
  }

  getAllOperators(): Observable<Operator[]> {
    return this.http.get<Operator[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  getOperatorById(id: number): Observable<Operator> {
    return this.http.get<Operator>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  updateOperator(id: number, dto: Operator): Observable<Operator> {
    return this.http.put<Operator>(`${this.apiUrl}/${id}`, dto).pipe(
      catchError(this.handleError)
    );
  }

  deleteOperator(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'Une erreur est survenue';
    if (error.status === 0) {
      message = 'Erreur réseau';
    } else if (error.status === 404) {
      message = 'Opérateur non trouvé';
    } else {
      message = `Erreur ${error.status}: ${error.message}`;
    }
    console.error('[OperatorService]', message);
    return throwError(() => new Error(message));
  }
}
