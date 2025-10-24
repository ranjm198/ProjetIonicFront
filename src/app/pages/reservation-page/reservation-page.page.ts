import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReservationService } from '../../services/reservation.service';
import { TripService } from 'src/app/services/trip.service';

@Component({
  selector: 'app-reservation-page',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
  templateUrl: './reservation-page.page.html',
  styleUrls: ['./reservation-page.page.css']
})
export class ReservationPage implements OnInit {
  tripId: string = '';
  trip: any;
  seats: number = 1;

  constructor(
    private route: ActivatedRoute,
    private tripService: TripService,
    private reservationService: ReservationService,
    private router: Router
  ) {}

  goBack() {
    this.router.navigate(['/user-home']);
  }
  ngOnInit() {
    this.tripId = this.route.snapshot.paramMap.get('id') || '';
    if (this.tripId) {
      this.tripService.getTripById(this.tripId).subscribe({
        next: (data) => (this.trip = data),
        error: (err) => console.error('Erreur chargement trajet:', err)
      });
    }
  }

  reserve() {
    if (this.seats < 1) return;

    this.reservationService.reserveTrip(this.tripId, this.seats).subscribe({
      next: () => {
        this.router.navigate(['/user-home']);
      },
      error: (err) => console.error('Erreur réservation:', err)
    });
  }
}
