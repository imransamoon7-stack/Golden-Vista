
import { Room, RoomType, User, UserRole } from './types';

export const INITIAL_ROOMS: Room[] = [
  {
    id: '1',
    name: 'Ocean View Deluxe',
    images: ['https://picsum.photos/800/600?random=1'],
    pricePerNight: 250,
    type: RoomType.DELUXE,
    maxGuests: 2,
    description: 'Breathtaking views of the Atlantic with a private balcony and king-sized bed.',
    amenities: ['Free WiFi', 'Mini Bar', 'Ocean View', 'Air Conditioning']
  },
  {
    id: '2',
    name: 'Executive Family Suite',
    images: ['https://picsum.photos/800/600?random=2'],
    pricePerNight: 450,
    type: RoomType.SUITE,
    maxGuests: 4,
    description: 'Perfect for families, featuring two bedrooms and a spacious living area.',
    amenities: ['Kitchenette', 'Two Bathrooms', 'Smart TV', 'Room Service']
  },
  {
    id: '3',
    name: 'Cozy Double Room',
    images: ['https://picsum.photos/800/600?random=3'],
    pricePerNight: 120,
    type: RoomType.DOUBLE,
    maxGuests: 2,
    description: 'A comfortable and modern space for short stays or business trips.',
    amenities: ['Desk', 'Coffee Maker', 'Fast WiFi']
  },
  {
    id: '4',
    name: 'Royal Penthouse',
    images: ['https://picsum.photos/800/600?random=4'],
    pricePerNight: 1200,
    type: RoomType.SUITE,
    maxGuests: 6,
    description: 'The pinnacle of luxury with 360-degree city views and private butler service.',
    amenities: ['Private Pool', 'Jacuzzi', 'Butler', 'Champagne on Arrival']
  }
];

export const MOCK_USERS: User[] = [
  { id: 'user1', name: 'Imran Ali', email: 'ImranAli@example.com', role: UserRole.USER },
  { id: 'admin1', name: 'Akash Hussain', email: 'akashhussain@grandhorizon.com', role: UserRole.ADMIN }
];
