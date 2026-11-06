import { TestBed } from '@angular/core/testing';
import { AboutPage } from './about';

describe('AboutPage', () => {
  it('explains GPS-based discovery and clarifies that location is not active', async () => {
    await TestBed.configureTestingModule({
      imports: [AboutPage],
    }).compileComponents();

    const fixture = TestBed.createComponent(AboutPage);
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('GPS');
    expect(text).toContain('does not access your device’s location yet');
  });
});
