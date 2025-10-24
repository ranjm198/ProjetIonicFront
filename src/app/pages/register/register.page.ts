import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.css']
})
export class RegisterPage {
  username = '';
  password = '';
  role: 'user' | 'admin' = 'user';

  constructor(private auth: AuthService, private router: Router, private toast: ToastController) {}

  async presentToast(msg: string) {
    const t = await this.toast.create({ message: msg, duration: 2000, position: 'bottom' });
    await t.present();
  }

 onRegister() {
  if (!this.username || !this.password) {
    this.presentToast('Tous les champs sont requis');
    return;
  }

  this.auth.register({ username: this.username, password: this.password, role: this.role }).subscribe({
    next: () => {
      this.presentToast('Inscription réussie 🎉');
      this.router.navigateByUrl('/login');
    },
    error: err => this.presentToast(err.error?.message || 'Erreur inscription')
  });
}
 goToLogin() {
    this.router.navigate(['/login']);
  }
}
