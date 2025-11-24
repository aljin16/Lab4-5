import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonIcon,
  IonBackButton,
  IonButtons,
  IonFab,
  IonFabButton,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { addIcons } from 'ionicons';
import { camera, images, trash, arrowBack, download } from 'ionicons/icons';

interface Photo {
  id: string;
  dataUrl: string;
  timestamp: Date;
}

@Component({
  selector: 'app-lab5',
  templateUrl: './lab5.page.html',
  styleUrls: ['./lab5.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonImg,
    IonIcon,
    IonBackButton,
    IonButtons,
    IonFab,
    IonFabButton,
    IonGrid,
    IonRow,
    IonCol
  ],
})
export class Lab5Page implements AfterViewInit {
  currentPhoto: string | null = null;
  photoGallery: Photo[] = [];
  isLoading: boolean = false;
  errorMessage: string | null = null;

  constructor() {
    addIcons({ camera, images, trash, arrowBack, download });
  }

  ngAfterViewInit(): void {
    // Load saved photos from localStorage
    this.loadGallery();
  }

  /**
   * Opens camera to take a new photo
   */
  async takePhoto(): Promise<void> {
    try {
      this.isLoading = true;
      this.errorMessage = null;

      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      });

      if (image.dataUrl) {
        this.currentPhoto = image.dataUrl;
        this.addToGallery(image.dataUrl);
      }
    } catch (error) {
      this.handleCameraError(error);
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Opens photo gallery to select existing photo
   */
  async selectFromGallery(): Promise<void> {
    try {
      this.isLoading = true;
      this.errorMessage = null;

      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos,
      });

      if (image.dataUrl) {
        this.currentPhoto = image.dataUrl;
        this.addToGallery(image.dataUrl);
      }
    } catch (error) {
      this.handleCameraError(error);
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Prompts user to choose between camera or gallery
   */
  async promptPhotoSource(): Promise<void> {
    try {
      this.isLoading = true;
      this.errorMessage = null;

      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt,
      });

      if (image.dataUrl) {
        this.currentPhoto = image.dataUrl;
        this.addToGallery(image.dataUrl);
      }
    } catch (error) {
      this.handleCameraError(error);
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Adds photo to gallery and saves to localStorage
   */
  private addToGallery(dataUrl: string): void {
    const photo: Photo = {
      id: this.generateId(),
      dataUrl: dataUrl,
      timestamp: new Date(),
    };

    this.photoGallery.unshift(photo);
    this.saveGallery();
  }

  /**
   * Displays selected photo from gallery
   */
  viewPhoto(photo: Photo): void {
    this.currentPhoto = photo.dataUrl;
  }

  /**
   * Deletes photo from gallery
   */
  deletePhoto(photoId: string, event: Event): void {
    event.stopPropagation();
    
    this.photoGallery = this.photoGallery.filter(p => p.id !== photoId);
    
    // Clear current photo if it's the one being deleted
    const deletedPhoto = this.photoGallery.find(p => p.id === photoId);
    if (deletedPhoto && this.currentPhoto === deletedPhoto.dataUrl) {
      this.currentPhoto = null;
    }
    
    this.saveGallery();
  }

  /**
   * Clears all photos from gallery
   */
  clearGallery(): void {
    if (confirm('Are you sure you want to delete all photos?')) {
      this.photoGallery = [];
      this.currentPhoto = null;
      this.saveGallery();
    }
  }

  /**
   * Downloads current photo
   */
  downloadPhoto(): void {
    if (!this.currentPhoto) return;

    const link = document.createElement('a');
    link.href = this.currentPhoto;
    link.download = `photo_${Date.now()}.jpg`;
    link.click();
  }

  /**
   * Saves gallery to localStorage
   */
  private saveGallery(): void {
    try {
      localStorage.setItem('lab5_gallery', JSON.stringify(this.photoGallery));
    } catch (error) {
      console.error('Error saving gallery:', error);
    }
  }

  /**
   * Loads gallery from localStorage
   */
  private loadGallery(): void {
    try {
      const saved = localStorage.getItem('lab5_gallery');
      if (saved) {
        this.photoGallery = JSON.parse(saved);
        // Set first photo as current if available
        if (this.photoGallery.length > 0) {
          this.currentPhoto = this.photoGallery[0].dataUrl;
        }
      }
    } catch (error) {
      console.error('Error loading gallery:', error);
    }
  }

  /**
   * Generates unique ID
   */
  private generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Handles camera errors
   */
  private handleCameraError(error: any): void {
    console.error('Camera error:', error);
    
    if (error.message && error.message.includes('User cancelled')) {
      this.errorMessage = 'Photo capture cancelled';
    } else if (error.message && error.message.includes('permission')) {
      this.errorMessage = 'Camera permission denied. Please enable camera access in settings.';
    } else {
      this.errorMessage = 'Unable to access camera. Please check permissions and try again.';
    }
  }

  /**
   * Formats date for display
   */
  formatDate(date: Date): string {
    const d = new Date(date);
    return d.toLocaleString();
  }
}
