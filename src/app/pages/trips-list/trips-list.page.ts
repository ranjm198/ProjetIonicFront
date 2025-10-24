import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { TripService } from 'src/app/services/trip.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-trips-list',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './trips-list.page.html',
  styleUrls: ['./trips-list.page.css']
})
export class TripsListPage implements OnInit {
  trips: any[] = [];

  constructor(private tripService: TripService, private alertCtrl: AlertController,private router: Router
  ) {}

  goBack() {
    this.router.navigate(['/admin']);
  }

  ngOnInit() {
    this.loadTrips();
  }

  loadTrips() {
    this.tripService.getAllTrips().subscribe({
      next: (data) => (this.trips = data),
      error: (err) => console.error('Erreur chargement trajets:', err)
    });
  }

  async addTrip() {
    const alert = await this.alertCtrl.create({
      header: '➕ Ajouter un trajet',
      inputs: [
        { name: 'depart', type: 'text', placeholder: 'Départ' },
        { name: 'arrivee', type: 'text', placeholder: 'Arrivée' },
        { name: 'prix', type: 'number', placeholder: 'Prix (DT)' },
        { name: 'date', type: 'date', placeholder: 'Date' }
      ],
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Enregistrer',
          handler: (data) => {
            if (!data.depart || !data.arrivee || !data.prix || !data.date) {
              alert.message = '⚠️ Tous les champs sont obligatoires.';
              return false;
            }

            this.tripService.addTrip(data).subscribe({
              next: (res) => this.trips.push(res.trip),
              error: (err) => console.error('Erreur ajout trajet:', err)
            });

            return true;
          }
        }
      ]
    });

    await alert.present();
  }

  async editTrip(trip: any) {
    const alert = await this.alertCtrl.create({
      header: '✏️ Modifier trajet',
      inputs: [
        { name: 'depart', type: 'text', placeholder: 'Départ', value: trip.depart },
        { name: 'arrivee', type: 'text', placeholder: 'Arrivée', value: trip.arrivee },
        { name: 'prix', type: 'number', placeholder: 'Prix (DT)', value: trip.prix },
        { name: 'date', type: 'date', placeholder: 'Date', value: trip.date.split('T')[0] }
      ],
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Enregistrer',
          handler: (data) => {
            if (!data.depart || !data.arrivee || !data.prix || !data.date) {
              alert.message = '⚠️ Tous les champs sont obligatoires.';
              return false;
            }

            this.tripService.updateTrip(trip._id, data).subscribe({
              next: (res) => {
                const index = this.trips.findIndex(t => t._id === trip._id);
                if (index > -1) this.trips[index] = res.updated;
              },
              error: (err) => console.error('Erreur modification trajet:', err)
            });

            return true;
          }
        }
      ]
    });

    await alert.present();
  }

  async deleteTrip(id: string) {
    const alert = await this.alertCtrl.create({
      header: '❌ Supprimer trajet',
      message: 'Voulez-vous vraiment supprimer ce trajet ?',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Supprimer',
          handler: () => {
            this.tripService.deleteTrip(id).subscribe({
              next: () => this.trips = this.trips.filter(t => t._id !== id),
              error: (err) => console.error('Erreur suppression trajet:', err)
            });
          }
        }
      ]
    });

    await alert.present();
  }
}
