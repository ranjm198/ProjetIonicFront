import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home.page';
import { LoginPage } from './pages/login/login.page';
import { RegisterPage } from './pages/register/register.page';
import { UserHomePage } from './pages/user-home/user-home.page';
import { AdminPage } from './pages/admin/admin.page';
import { ReservationPage } from './pages/reservation-page/reservation-page.page';
import { MyReservationsComponent } from './pages/my-reservations/my-reservations.component';
import { ReservationManagerComponent } from './pages/reservation-manager/reservation-manager.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePage },
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterPage },
  { path: 'admin', component: AdminPage },
  { path: 'user-home', component: UserHomePage },
  { path: 'admin/trips', loadComponent: () => import('./pages/trips-list/trips-list.page').then(m => m.TripsListPage) },
  { path: 'reservation/:id', component: ReservationPage },
  { path: 'my-reservations', component: MyReservationsComponent },
   { path: 'admin/reservations', component: ReservationManagerComponent },
];
