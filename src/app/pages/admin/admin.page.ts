import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule,IonicModule ],
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.css']
})
export class AdminPage {
  constructor(public auth: AuthService,private router: Router) {}
  logout() {
    this.auth.logout();
  }
  goToTrips() {
    this.router.navigate(['/admin/trips']);
  }

  goToReservations() {
    this.router.navigate(['/admin/reservations']);
  }
}
