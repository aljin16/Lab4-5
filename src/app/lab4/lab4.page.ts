import { Component, OnInit } from '@angular/core';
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
  IonIcon,
  IonBackButton,
  IonButtons
} from '@ionic/angular/standalone';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { addIcons } from 'ionicons';
import { trophy, refresh, arrowBack } from 'ionicons/icons';

interface Target {
  id: number;
  x: number;
  y: number;
  size: number;
  active: boolean;
}

@Component({
  selector: 'app-lab4',
  templateUrl: './lab4.page.html',
  styleUrls: ['./lab4.page.scss'],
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
    IonIcon,
    IonBackButton,
    IonButtons
  ],
})
export class Lab4Page implements OnInit {
  targets: Target[] = [];
  score: number = 0;
  timeLeft: number = 30;
  gameActive: boolean = false;
  gameOver: boolean = false;
  highScore: number = 0;
  private gameTimer: any;
  private targetTimer: any;

  constructor() {
    addIcons({ trophy, refresh, arrowBack });
  }

  ngOnInit() {
    this.loadHighScore();
  }

  /**
   * Starts the pointing game
   */
  async startGame(): Promise<void> {
    await this.triggerHaptic(ImpactStyle.Medium);
    
    this.resetGame();
    this.gameActive = true;
    this.gameOver = false;
    
    this.startGameTimer();
    this.spawnTarget();
  }

  /**
   * Resets game state
   */
  private resetGame(): void {
    this.score = 0;
    this.timeLeft = 30;
    this.targets = [];
    this.clearTimers();
  }

  /**
   * Starts the countdown timer
   */
  private startGameTimer(): void {
    this.gameTimer = setInterval(() => {
      this.timeLeft--;
      
      if (this.timeLeft <= 0) {
        this.endGame();
      } else if (this.timeLeft <= 5) {
        this.triggerHaptic(ImpactStyle.Light);
      }
    }, 1000);
  }

  /**
   * Spawns a new target at random position
   */
  private spawnTarget(): void {
    if (!this.gameActive) return;

    const target: Target = {
      id: Date.now(),
      x: Math.random() * 80 + 5, // 5-85% to keep within bounds
      y: Math.random() * 70 + 10, // 10-80% to keep within bounds
      size: Math.random() * 30 + 40, // 40-70px
      active: true,
    };

    this.targets.push(target);

    // Remove target after 2 seconds if not hit
    this.targetTimer = setTimeout(() => {
      this.removeTarget(target.id);
      if (this.gameActive) {
        this.spawnTarget();
      }
    }, 2000);
  }

  /**
   * Handles target hit
   */
  async onTargetHit(target: Target): Promise<void> {
    if (!target.active || !this.gameActive) return;

    target.active = false;
    this.score += 10;

    // Trigger success haptic feedback
    await this.triggerHaptic(ImpactStyle.Heavy);

    // Bonus points for speed
    if (this.timeLeft > 20) {
      this.score += 5;
      await this.triggerHaptic(ImpactStyle.Medium);
    }

    this.removeTarget(target.id);
    this.spawnTarget();
  }

  /**
   * Removes target from array
   */
  private removeTarget(id: number): void {
    this.targets = this.targets.filter(t => t.id !== id);
  }

  /**
   * Ends the game
   */
  private async endGame(): Promise<void> {
    this.gameActive = false;
    this.gameOver = true;
    this.clearTimers();
    this.targets = [];

    // Victory haptic pattern
    await this.triggerHaptic(ImpactStyle.Heavy);
    await this.delay(200);
    await this.triggerHaptic(ImpactStyle.Heavy);

    // Update high score
    if (this.score > this.highScore) {
      this.highScore = this.score;
      this.saveHighScore();
      await this.delay(200);
      await this.triggerHaptic(ImpactStyle.Heavy);
    }
  }

  /**
   * Clears all timers
   */
  private clearTimers(): void {
    if (this.gameTimer) {
      clearInterval(this.gameTimer);
    }
    if (this.targetTimer) {
      clearTimeout(this.targetTimer);
    }
  }

  /**
   * Triggers haptic feedback
   */
  private async triggerHaptic(style: ImpactStyle): Promise<void> {
    try {
      await Haptics.impact({ style });
    } catch (error) {
      console.error('Haptics not available:', error);
    }
  }

  /**
   * Utility delay function
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Saves high score to localStorage
   */
  private saveHighScore(): void {
    localStorage.setItem('lab4_highscore', this.highScore.toString());
  }

  /**
   * Loads high score from localStorage
   */
  private loadHighScore(): void {
    const saved = localStorage.getItem('lab4_highscore');
    this.highScore = saved ? parseInt(saved, 10) : 0;
  }

  /**
   * Handles missed tap (tap on empty area)
   */
  async onMissedTap(): Promise<void> {
    if (!this.gameActive) return;
    
    // Light haptic for missed tap
    await this.triggerHaptic(ImpactStyle.Light);
  }
}
