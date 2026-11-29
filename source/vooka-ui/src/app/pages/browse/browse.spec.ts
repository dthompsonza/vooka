import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { BrowsePage } from './browse';

describe('BrowsePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrowsePage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('navigates the mock location hierarchy to area profiles', async () => {
    const fixture = TestBed.createComponent(BrowsePage);
    fixture.detectChanges();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    fixture.detectChanges();

    const clickChoice = (label: string): void => {
      const button = [...fixture.nativeElement.querySelectorAll('button')].find((candidate) =>
        candidate.textContent?.trim().includes(label),
      );
      expect(button).toBeTruthy();
      button?.click();
      fixture.detectChanges();
    };

    clickChoice('Western Cape');
    clickChoice('Cape Town');
    clickChoice('Parklands');
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Profiles in Parklands');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Nandi');
  });
});
