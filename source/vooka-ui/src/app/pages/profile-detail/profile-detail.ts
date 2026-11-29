import { Component, OnInit, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MockVookaApi, ProviderProfile } from '../../data/mock-vooka-api';

@Component({
  imports: [MatButtonModule, RouterLink],
  selector: 'app-profile-detail',
  styleUrl: './profile-detail.scss',
  templateUrl: './profile-detail.html',
})
export class ProfileDetailPage implements OnInit {
  private readonly api = inject(MockVookaApi);
  private readonly route = inject(ActivatedRoute);

  protected readonly profile = signal<ProviderProfile | undefined>(undefined);
  protected readonly loading = signal(true);

  ngOnInit(): void {
    const profileId = this.route.snapshot.paramMap.get('id');
    if (profileId) {
      this.api.getProfile(profileId).then((profile) => {
        this.profile.set(profile);
        this.loading.set(false);
      });
    } else {
      this.loading.set(false);
    }
  }
}
