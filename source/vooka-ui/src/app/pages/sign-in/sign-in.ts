import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [MatButtonModule],
  selector: 'app-sign-in',
  styleUrl: './sign-in.scss',
  templateUrl: './sign-in.html',
})
export class SignInPage {
  protected readonly demoMessage =
    'Google sign-in is not connected in this preview. No account data was sent or saved.';
}
