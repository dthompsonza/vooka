import { Component, OnInit, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import {
  BrowseCity,
  BrowseProvince,
  MassageClassification,
  MockVookaApi,
  ProviderProfile,
} from '../../data/mock-vooka-api';

@Component({
  imports: [MatButtonModule, MatFormFieldModule, MatSelectModule, RouterLink],
  selector: 'app-browse',
  styleUrl: './browse.scss',
  templateUrl: './browse.html',
})
export class BrowsePage implements OnInit {
  private readonly api = inject(MockVookaApi);

  protected readonly provinces = signal<BrowseProvince[]>([]);
  protected selectedProvince: BrowseProvince | null = null;
  protected selectedCity: BrowseCity | null = null;
  protected selectedArea: string | null = null;
  protected readonly profiles = signal<ProviderProfile[]>([]);
  protected readonly loadingProfiles = signal(false);
  protected classificationFilter: MassageClassification | 'All' = 'All';
  protected sortBy: 'name' | 'nearest' = 'name';
  protected readonly classifications: MassageClassification[] = [
    'Massage',
    'Sensual Massage',
    'Healing/Spiritual',
    'Sports',
  ];

  ngOnInit(): void {
    this.api.getBrowseProvinces().then((provinces) => {
      this.provinces.set(provinces);
    });
  }

  protected selectProvince(province: BrowseProvince): void {
    this.selectedProvince = province;
    this.selectedCity = null;
    this.selectedArea = null;
    this.profiles.set([]);
  }

  protected selectCity(city: BrowseCity): void {
    this.selectedCity = city;
    this.selectedArea = null;
    this.profiles.set([]);
  }

  protected selectArea(area: string): void {
    if (!this.selectedProvince || !this.selectedCity) {
      return;
    }

    this.selectedArea = area;
    this.loadingProfiles.set(true);
    this.api
      .getProfilesForArea(this.selectedProvince.name, this.selectedCity.name, area)
      .then((profiles) => {
        this.profiles.set(profiles);
        this.loadingProfiles.set(false);
      });
  }

  protected get visibleProfiles(): ProviderProfile[] {
    const filtered =
      this.classificationFilter === 'All'
        ? this.profiles()
        : this.profiles().filter((profile) => profile.classification === this.classificationFilter);

    return [...filtered].sort((first, second) =>
      this.sortBy === 'nearest'
        ? first.distanceKm - second.distanceKm
        : first.name.localeCompare(second.name),
    );
  }

  protected resetToProvince(): void {
    this.selectedProvince = null;
    this.selectedCity = null;
    this.selectedArea = null;
    this.profiles.set([]);
  }

  protected resetToCity(): void {
    this.selectedCity = null;
    this.selectedArea = null;
    this.profiles.set([]);
  }

  protected resetToArea(): void {
    this.selectedArea = null;
    this.profiles.set([]);
  }

  protected genderSymbol(gender: ProviderProfile['gender']): string {
    if (gender === 'Woman') return '♀';
    if (gender === 'Man') return '♂';
    return '⚧';
  }
}
