import { Injectable } from '@angular/core';

export type MassageClassification = 'Massage' | 'Sensual Massage' | 'Healing/Spiritual' | 'Sports';

export interface ProviderProfile {
  id: string;
  name: string;
  classification: MassageClassification;
  gender: 'Woman' | 'Man' | 'Non-binary';
  province: string;
  city: string;
  suburb: string;
  areaGroup: string;
  distanceKm: number;
  tagline: string;
  description: string;
  photoUrl: string;
  rating: number;
  reviewCount: number;
  massageAreas: string[];
  reviews: string[];
}

export interface MassageCategory {
  id: MassageClassification;
  profiles: ProviderProfile[];
}

export interface HomeData {
  sampleLocation: string;
  categories: MassageCategory[];
}

export interface SuburbGroup {
  name: string;
  suburbs: string[];
}

export interface BrowseCity {
  name: string;
  areaGroups: SuburbGroup[];
}

export interface BrowseProvince {
  name: string;
  cities: BrowseCity[];
}

const profiles: ProviderProfile[] = [
  {
    id: 'maya-cape-town',
    name: 'Maya',
    classification: 'Massage',
    gender: 'Woman',
    province: 'Western Cape',
    city: 'Cape Town',
    suburb: 'Sea Point',
    areaGroup: 'Atlantic Seaboard',
    distanceKm: 2.4,
    tagline: 'A slower moment, just for you',
    description:
      'A calm, welcoming space for restorative massage and a little breathing room in a busy week.',
    photoUrl: 'https://picsum.photos/seed/vooka-demo-01/800/800',
    rating: 4.9,
    reviewCount: 18,
    massageAreas: ['Head', 'Shoulders', 'Back', 'Arms', 'Legs', 'Feet'],
    reviews: ['A peaceful experience from start to finish.', 'Thoughtful, warm, and professional.'],
  },
  {
    id: 'lebo-cape-town',
    name: 'Lebo',
    classification: 'Massage',
    gender: 'Woman',
    province: 'Western Cape',
    city: 'Cape Town',
    suburb: 'Gardens',
    areaGroup: 'City Bowl',
    distanceKm: 4.1,
    tagline: 'Find your balance',
    description:
      'Relaxation-focused treatments in a quiet studio, with time to settle in and feel at ease.',
    photoUrl: 'https://picsum.photos/seed/vooka-demo-02/800/800',
    rating: 4.8,
    reviewCount: 12,
    massageAreas: ['Neck', 'Shoulders', 'Back', 'Hands', 'Legs'],
    reviews: ['Really lovely and attentive.', 'The studio was calm and comfortable.'],
  },
  {
    id: 'nandi-cape-town',
    name: 'Nandi',
    classification: 'Massage',
    gender: 'Woman',
    province: 'Western Cape',
    city: 'Cape Town',
    suburb: 'Parklands',
    areaGroup: 'Blouberg',
    distanceKm: 12.6,
    tagline: 'Restore, reset, renew',
    description:
      'Personalised massage sessions designed around what helps you feel rested and restored.',
    photoUrl: 'https://picsum.photos/seed/vooka-demo-03/800/800',
    rating: 5.0,
    reviewCount: 9,
    massageAreas: ['Head', 'Neck', 'Shoulders', 'Back', 'Legs'],
    reviews: ['Such a lovely reset after a long week.'],
  },
  {
    id: 'alex-cape-town',
    name: 'Alex',
    classification: 'Sensual Massage',
    gender: 'Non-binary',
    province: 'Western Cape',
    city: 'Cape Town',
    suburb: 'Sea Point',
    areaGroup: 'Atlantic Seaboard',
    distanceKm: 3.2,
    tagline: 'A mindful, relaxed escape',
    description:
      'A private, respectful space focused on relaxation, clear boundaries, and a mindful experience.',
    photoUrl: 'https://picsum.photos/seed/vooka-demo-04/800/800',
    rating: 4.7,
    reviewCount: 7,
    massageAreas: ['Head', 'Shoulders', 'Arms', 'Back', 'Legs'],
    reviews: ['Clear communication and a very relaxing session.'],
  },
  {
    id: 'sam-johannesburg',
    name: 'Sam',
    classification: 'Sports',
    gender: 'Man',
    province: 'Gauteng',
    city: 'Johannesburg',
    suburb: 'Sandton',
    areaGroup: 'Sandton',
    distanceKm: 1.8,
    tagline: 'Move well. Feel good.',
    description:
      'Sports and recovery massage with a practical, movement-aware approach to your session.',
    photoUrl: 'https://picsum.photos/seed/vooka-demo-05/800/800',
    rating: 4.9,
    reviewCount: 21,
    massageAreas: ['Shoulders', 'Arms', 'Back', 'Legs', 'Feet'],
    reviews: ['Professional and knowledgeable.', 'Great recovery session.'],
  },
  {
    id: 'jordan-cape-town',
    name: 'Jordan',
    classification: 'Sports',
    gender: 'Non-binary',
    province: 'Western Cape',
    city: 'Cape Town',
    suburb: 'Table View',
    areaGroup: 'Blouberg',
    distanceKm: 15.4,
    tagline: 'Recovery for the way you move',
    description:
      'A practical recovery session focused on helping active people feel ready to move again.',
    photoUrl: 'https://picsum.photos/seed/vooka-demo-06/800/800',
    rating: 4.8,
    reviewCount: 6,
    massageAreas: ['Shoulders', 'Arms', 'Back', 'Legs', 'Feet'],
    reviews: ['Clear, supportive, and focused on recovery.'],
  },
  {
    id: 'thabo-cape-town',
    name: 'Thabo',
    classification: 'Healing/Spiritual',
    gender: 'Man',
    province: 'Western Cape',
    city: 'Cape Town',
    suburb: 'Gardens',
    areaGroup: 'City Bowl',
    distanceKm: 5.3,
    tagline: 'Space to reconnect',
    description: 'A gentle, grounded practice with a focus on relaxation and whole-body wellbeing.',
    photoUrl: 'https://picsum.photos/seed/vooka-demo-07/800/800',
    rating: 4.8,
    reviewCount: 11,
    massageAreas: ['Head', 'Neck', 'Shoulders', 'Back', 'Hands'],
    reviews: ['A grounding and thoughtful experience.'],
  },
];

const categories: MassageCategory[] = [
  {
    id: 'Massage',
    profiles: profiles.filter((profile) => profile.classification === 'Massage'),
  },
  {
    id: 'Sensual Massage',
    profiles: profiles.filter((profile) => profile.classification === 'Sensual Massage'),
  },
  {
    id: 'Healing/Spiritual',
    profiles: profiles.filter((profile) => profile.classification === 'Healing/Spiritual'),
  },
  {
    id: 'Sports',
    profiles: profiles.filter((profile) => profile.classification === 'Sports'),
  },
];

const browseProvinces: BrowseProvince[] = [
  {
    name: 'Western Cape',
    cities: [
      {
        name: 'Cape Town',
        areaGroups: [
          { name: 'Atlantic Seaboard', suburbs: ['Sea Point'] },
          { name: 'Blouberg', suburbs: ['Parklands', 'Table View'] },
          { name: 'City Bowl', suburbs: ['Gardens'] },
        ],
      },
    ],
  },
  {
    name: 'Gauteng',
    cities: [
      {
        name: 'Johannesburg',
        areaGroups: [{ name: 'Sandton', suburbs: ['Sandton'] }],
      },
    ],
  },
];

@Injectable({ providedIn: 'root' })
export class MockVookaApi {
  getHomeData(): Promise<HomeData> {
    return Promise.resolve({
      sampleLocation: 'Cape Town, Western Cape',
      categories: categories.map((category) => ({
        ...category,
        profiles: category.profiles.filter((profile) => profile.city === 'Cape Town'),
      })),
    });
  }

  getBrowseProvinces(): Promise<BrowseProvince[]> {
    return Promise.resolve(browseProvinces);
  }

  getProfilesForArea(province: string, city: string, suburb: string): Promise<ProviderProfile[]> {
    return Promise.resolve(
      profiles.filter(
        (profile) =>
          profile.province === province && profile.city === city && profile.suburb === suburb,
      ),
    );
  }

  getProfile(profileId: string): Promise<ProviderProfile | undefined> {
    return Promise.resolve(profiles.find((profile) => profile.id === profileId));
  }
}
