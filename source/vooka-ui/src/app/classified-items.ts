export interface ClassifiedItem {
  id: string;
  title: string;
  imageId: string;
  imageAlt: string;
  titleTone: 'dark' | 'light';
}

export const CLASSIFIED_ITEMS: ClassifiedItem[] = [
  {
    id: 'plumbing',
    title: 'Plumbing',
    imageId: 'photo-1581578731548-c64695cc6952',
    imageAlt: 'Home improvement work in progress',
    titleTone: 'dark',
  },
  {
    id: 'handyman',
    title: 'Handyman',
    imageId: 'photo-1504307651254-35680f356dfd',
    imageAlt: 'Construction worker on a job site',
    titleTone: 'light',
  },
  {
    id: 'hairdresser',
    title: 'Hairdresser',
    imageId: 'photo-1522335789203-aabd1fc54bc9',
    imageAlt: 'Hair and beauty services',
    titleTone: 'light',
  },
  {
    id: 'nannies',
    title: 'Nannies Wanted',
    imageId: 'photo-1503454537195-1dcabb73ffb9',
    imageAlt: 'Child playing outdoors',
    titleTone: 'dark',
  },
  {
    id: 'missed-connections',
    title: 'Missed Connections',
    imageId: 'photo-1517841905240-472988babdf9',
    imageAlt: 'Portrait of a person',
    titleTone: 'dark',
  },
  {
    id: 'lost-found',
    title: 'Lost & Found',
    imageId: 'photo-1553062407-98eeb64c6a62',
    imageAlt: 'Travel bag ready to go',
    titleTone: 'light',
  },
  {
    id: 'furniture',
    title: 'Furniture',
    imageId: 'photo-1555041469-a586c61ea9bc',
    imageAlt: 'Comfortable sofa in a living room',
    titleTone: 'dark',
  },
  {
    id: 'pet-sitting',
    title: 'Pet Sitting',
    imageId: 'photo-1543466835-00a7907e9de1',
    imageAlt: 'Friendly dog looking at the camera',
    titleTone: 'dark',
  },
  {
    id: 'gardening',
    title: 'Gardening',
    imageId: 'photo-1416879595882-3373a0480b5b',
    imageAlt: 'Gardening plants and tools',
    titleTone: 'light',
  },
  {
    id: 'electronics',
    title: 'Electronics',
    imageId: 'photo-1518770660439-4636190af475',
    imageAlt: 'Electronic circuit board',
    titleTone: 'light',
  },
];
