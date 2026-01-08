
export enum RoomType {
  SINGLE = 'Single',
  DOUBLE = 'Double',
  DELUXE = 'Deluxe',
  SUITE = 'Suite'
}

export enum BookingStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  CANCELLED = 'Cancelled'
}

export enum UserRole {
  USER = 'User',
  ADMIN = 'Admin'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Room {
  id: string;
  name: string;
  images: string[];
  pricePerNight: number;
  type: RoomType;
  maxGuests: number;
  description: string;
  amenities: string[];
}

export interface Booking {
  id: string;
  roomId: string;
  userId: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
  guestName: string;
  guestCount: number;
}

export interface AppState {
  currentUser: User | null;
  rooms: Room[];
  bookings: Booking[];
}
