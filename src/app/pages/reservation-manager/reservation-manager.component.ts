import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reservation-manager',
  templateUrl: './reservation-manager.component.html',
  styleUrls: ['./reservation-manager.component.css'],
  standalone: true,
  imports: [CommonModule, IonicModule, DatePipe]
})
export class ReservationManagerComponent {
  reservations: any[] = [];

  private apiUrl = 'http://localhost:3000/api/reservations';

  constructor(private http: HttpClient, private router: Router
  ) {}

  goBack() {
    this.router.navigate(['/admin']);
  }
  ngOnInit() {
    this.loadReservations();
  }

  loadReservations() {
    const token = localStorage.getItem('token');
    this.http.get<any[]>(this.apiUrl, {
      headers: { Authorization: `Bearer ${token}` }
    }).subscribe({
      next: (res) => this.reservations = res,
      error: (err) => console.error('Erreur chargement réservations', err)
    });
  }
}
