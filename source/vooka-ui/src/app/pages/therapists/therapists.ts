import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MatButtonModule, RouterLink],
  selector: 'app-therapists',
  styleUrl: './therapists.scss',
  templateUrl: './therapists.html',
})
export class TherapistsPage {}
