import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { fingerPrint, camera, school } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol
  ],
})
export class HomePage {
  constructor(private router: Router) {
    addIcons({ fingerPrint, camera, school });
  }

  /**
   * Navigates to Lab4 page
   */
  navigateToLab4(): void {
    this.router.navigate(['/lab4']);
  }

  /**
   * Navigates to Lab5 page
   */
  navigateToLab5(): void {
    this.router.navigate(['/lab5']);
  }
}
