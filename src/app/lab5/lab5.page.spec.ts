import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Lab5Page } from './lab5.page';

describe('Lab5Page', () => {
  let component: Lab5Page;
  let fixture: ComponentFixture<Lab5Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lab5Page],
    }).compileComponents();

    fixture = TestBed.createComponent(Lab5Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with no current photo', () => {
    expect(component.currentPhoto).toBeNull();
  });

  it('should initialize with empty gallery', () => {
    expect(component.photoGallery).toBeDefined();
    expect(Array.isArray(component.photoGallery)).toBe(true);
  });
});
