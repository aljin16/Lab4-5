import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Lab4Page } from './lab4.page';

describe('Lab4Page', () => {
  let component: Lab4Page;
  let fixture: ComponentFixture<Lab4Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lab4Page],
    }).compileComponents();

    fixture = TestBed.createComponent(Lab4Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with correct default values', () => {
    expect(component.score).toBe(0);
    expect(component.timeLeft).toBe(30);
    expect(component.gameActive).toBe(false);
    expect(component.gameOver).toBe(false);
  });
});
