import { TestBed } from '@angular/core/testing';
import { HomePage } from './home';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
    }).compileComponents();
  });

  it('should render all ten sample classifieds with contrast styles', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('.listing-card');
    expect(cards.length).toBe(10);
    expect(fixture.nativeElement.querySelector('.title-dark')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.title-light')).toBeTruthy();
  });
});
