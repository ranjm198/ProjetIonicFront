import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private apiUrl = 'http://localhost:3000/api/reservations';

  constructor(private http: HttpClient) {}

  reserveTrip(tripId: string, seats: number): Observable<any> {
    const token = localStorage.getItem('token');
    return this.http.post<any>(
      this.apiUrl,
      { tripId, seats },
      { headers: { Authorization: `Bearer ${token}` } }
    );
  }

  getMyReservations(): Observable<any[]> {
    const token = localStorage.getItem('token');
    return this.http.get<any[]>(`${this.apiUrl}/my`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
}
