import { Component, OnInit, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { HomeData, MassageClassification, MockVookaApi } from '../../data/mock-vooka-api';

@Component({
  imports: [MatButtonModule, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class HomePage implements OnInit {
  private readonly api = inject(MockVookaApi);

  protected readonly data = signal<HomeData | undefined>(undefined);
  private readonly expandedCategories = new Set<MassageClassification>(['Massage']);

  ngOnInit(): void {
    this.api.getHomeData().then((data) => {
      this.data.set(data);
    });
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
}
