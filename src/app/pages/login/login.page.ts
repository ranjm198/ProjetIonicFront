import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.css']
})
export class LoginPage {
  username = '';
  password = '';

  constructor(private auth: AuthService, private router: Router, private toast: ToastController) {}

  async presentToast(msg: string) {
    const t = await this.toast.create({ message: msg, duration: 2000, position: 'bottom' });
    await t.present();
  }
 goToRegister() {
    this.router.navigate(['/register']);
  }
 onLogin() {
    this.auth.login({ username: this.username, password: this.password }).subscribe({
      next: (res) => {
        this.auth.saveUser(res.token, res.role);
        if (res.role === 'admin') this.router.navigateByUrl('/admin');
        else this.router.navigateByUrl('/user-home');
      },
      error: () => alert('Identifiants invalides ❌')
    });
  }
}

