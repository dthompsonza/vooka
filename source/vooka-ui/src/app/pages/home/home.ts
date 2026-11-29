import { Component, HostListener, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { HomeData, MassageClassification, MockVookaApi } from '../../data/mock-vooka-api';

@Component({
  imports: [MatButtonModule, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class HomePage implements OnDestroy, OnInit {
  private readonly api = inject(MockVookaApi);

  protected readonly data = signal<HomeData | undefined>(undefined);
  protected readonly taglinesFading = signal(false);
  protected readonly taglinesRevealing = signal(false);
  private readonly expandedCategories = new Set<MassageClassification>(['Massage']);
  private readonly taglineFadeDurations = new Map<string, number>();
  private inactivityTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.restartInactivityTimer();
    this.api.getHomeData().then((data) => {
      this.data.set(data);
    });
  }

  ngOnDestroy(): void {
    if (this.inactivityTimer) {
      clearTimeout(this.inactivityTimer);
    }
  }

  @HostListener('document:click')
  @HostListener('window:scroll')
  protected handleActivity(): void {
    this.taglinesFading.set(false);
    this.taglinesRevealing.set(true);
    this.restartInactivityTimer();
  }

  protected handlePointerEnter(event: PointerEvent): void {
    if (event.pointerType === 'mouse') {
      this.handleActivity();
    }
  }

  protected toggleCategory(category: MassageClassification): void {
    if (this.expandedCategories.has(category)) {
      this.expandedCategories.delete(category);
    } else {
      this.expandedCategories.add(category);
    }
  }

  protected isExpanded(category: MassageClassification): boolean {
    return this.expandedCategories.has(category);
  }

  protected getTaglineFadeDuration(profileId: string): number {
    let duration = this.taglineFadeDurations.get(profileId);
    if (duration === undefined) {
      duration = 3500 + Math.random() * 4000;
      this.taglineFadeDurations.set(profileId, duration);
    }

    return duration;
  }

  private restartInactivityTimer(): void {
    if (this.inactivityTimer) {
      clearTimeout(this.inactivityTimer);
    }

    this.inactivityTimer = setTimeout(() => {
      this.taglinesRevealing.set(false);
      this.taglinesFading.set(true);
    }, 10_000);
  }
}
