import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.css']
})
export class HomePage {
    constructor(private router: Router) {}

  goToLogin() {
    this.router.navigate(['/login']);
  }
  message = 'Bienvenue sur EasyBus 🚍';
}
