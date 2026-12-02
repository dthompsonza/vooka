import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { MockVookaApi } from '../../data/mock-vooka-api';
import { vi } from 'vitest';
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
    expect(compiled.textContent).not.toContain('MASSAGE, ON YOUR TERMS');
    expect(compiled.textContent).not.toContain('Find a massage profile near you');
    expect(compiled.textContent).not.toContain('Explore local providers');
  });

  it('shows category descriptions and profile counts in category badges', async () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();

    const labels = fixture.nativeElement.querySelectorAll('.category-label');
    expect(labels.length).toBe(4);
    expect(labels[0].querySelector('span')?.textContent?.trim()).toBe('Massage');

    const badges = fixture.nativeElement.querySelectorAll('.category-badge');
    expect(badges.length).toBe(4);
    expect(badges[0].textContent?.trim()).toBe('3');
    expect(badges[0].getAttribute('aria-label')).toBe('3 profiles');
  });

  it('uses the entire category header to toggle expansion without an icon', async () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();

    const header = fixture.nativeElement.querySelector('.category-bar') as HTMLButtonElement;
    expect(header.querySelector('.category-chevron')).toBeNull();
    expect(header.getAttribute('aria-expanded')).toBe('true');
    expect(header.classList.contains('category-expanded')).toBe(true);

    header.click();
    fixture.detectChanges();
    expect(header.getAttribute('aria-expanded')).toBe('false');
    expect(header.classList.contains('category-expanded')).toBe(false);

    header.click();
    fixture.detectChanges();
    expect(header.getAttribute('aria-expanded')).toBe('true');
  });

  it('uses a distinct stable Picsum image URL for every mock profile', async () => {
    const data = await TestBed.inject(MockVookaApi).getHomeData();
    const imageUrls = data.categories.flatMap((category) =>
      category.profiles.map((profile) => profile.photoUrl),
    );

    expect(imageUrls).toHaveLength(6);
    expect(imageUrls.every((url) => url.startsWith('https://picsum.photos/seed/vooka-demo-'))).toBe(
      true,
    );
    expect(new Set(imageUrls).size).toBe(imageUrls.length);
  });

  it('fades profile taglines after inactivity and restores them on click or scroll', async () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();

    const tagline = fixture.nativeElement.querySelector('.profile-tagline') as HTMLElement;
    expect(tagline.classList.contains('tagline-fading')).toBe(false);

    vi.advanceTimersByTime(10_000);
    fixture.detectChanges();
    expect(tagline.classList.contains('tagline-fading')).toBe(true);

    document.dispatchEvent(new MouseEvent('click'));
    fixture.detectChanges();
    expect(tagline.classList.contains('tagline-fading')).toBe(false);
    expect(tagline.classList.contains('tagline-revealing')).toBe(true);

    vi.advanceTimersByTime(10_000);
    fixture.detectChanges();
    expect(tagline.classList.contains('tagline-fading')).toBe(true);

    window.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();
    expect(tagline.classList.contains('tagline-fading')).toBe(false);
    expect(tagline.classList.contains('tagline-revealing')).toBe(true);

    vi.advanceTimersByTime(10_000);
    fixture.detectChanges();
    expect(tagline.classList.contains('tagline-fading')).toBe(true);

    const touchEnter = new Event('pointerenter');
    Object.defineProperty(touchEnter, 'pointerType', { value: 'touch' });
    fixture.nativeElement.querySelector('.profile-tile').dispatchEvent(touchEnter);
    fixture.detectChanges();
    expect(tagline.classList.contains('tagline-fading')).toBe(true);

    const pointerEnter = new Event('pointerenter');
    Object.defineProperty(pointerEnter, 'pointerType', { value: 'mouse' });
    fixture.nativeElement.querySelector('.profile-tile').dispatchEvent(pointerEnter);
    fixture.detectChanges();
    expect(tagline.classList.contains('tagline-fading')).toBe(false);
    expect(tagline.classList.contains('tagline-revealing')).toBe(true);
    vi.useRealTimers();
  });

  it('assigns each rendered profile a stable fade duration between 3.5 and 7.5 seconds', async () => {
    const random = vi
      .spyOn(Math, 'random')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(1);
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    await Promise.resolve();
    fixture.detectChanges();

    const taglines = Array.from(
      fixture.nativeElement.querySelectorAll('.profile-tagline') as NodeListOf<HTMLElement>,
    );
    const durations = taglines.map((tagline) =>
      Number.parseFloat(tagline.style.getPropertyValue('--tagline-fade-duration')),
    );

    expect(durations).toEqual([3500, 5500, 7500]);
    fixture.detectChanges();
    expect(
      taglines.map((tagline) =>
        Number.parseFloat(tagline.style.getPropertyValue('--tagline-fade-duration')),
      ),
    ).toEqual(durations);
    random.mockRestore();
  });
});
