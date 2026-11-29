import { TestBed } from '@angular/core/testing';
import { AboutPage } from './about';

describe('AboutPage', () => {
  it('explains the product purpose and makes demo limitations clear', async () => {
    await TestBed.configureTestingModule({
      imports: [AboutPage],
    }).compileComponents();

    const fixture = TestBed.createComponent(AboutPage);
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('discover massage-provider profiles');
    expect(text).toContain('demo preview');
    expect(text).toContain('device location are not connected');
  });
});
