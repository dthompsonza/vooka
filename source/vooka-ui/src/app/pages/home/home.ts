import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CLASSIFIED_ITEMS } from '../../classified-items';

@Component({
  imports: [MatCardModule],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class HomePage {
  protected readonly items = CLASSIFIED_ITEMS;

  protected imageUrl(imageId: string, width: 400 | 800): string {
    return `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=${width}&q=85`;
  }
}
