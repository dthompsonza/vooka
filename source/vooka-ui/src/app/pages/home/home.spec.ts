import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { HomePage } from './home';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders expandable massage categories and sample profiles', async () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.category-bar').length).toBe(4);
    expect(compiled.querySelectorAll('.profile-tile').length).toBe(3);
    expect(compiled.textContent).toContain('Cape Town, Western Cape');
  });
});
