import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TripService } from 'src/app/services/trip.service';
import { AuthService } from 'src/app/services/auth.service';


@Component({
  selector: 'app-user-home',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './user-home.page.html',
  styleUrls: ['./user-home.page.css']
})
export class UserHomePage implements OnInit {
  trips: any[] = [];

  constructor(public auth: AuthService, private tripService: TripService) {}

  ngOnInit() {
    this.loadTrips();
  }

  loadTrips() {
    this.tripService.getAllTrips().subscribe({
      next: (data) => this.trips = data,
      error: (err) => console.error('Erreur chargement trajets:', err)
    });
  }

  logout() {
    this.auth.logout();
  }
}
