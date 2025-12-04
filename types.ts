export enum UserRole {
  GUEST = 'guest',
  USER = 'user',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export interface BookingSlot {
  id: string;
  datetime: string; // ISO string
  isBooked: boolean;
  bookedBy?: string; // User Name
  reason?: string; // Reason for booking
  notes?: string; // Admin internal notes
}

export interface BlogComment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  role: UserRole;
}

export interface BlogPost {
  id: string;
  author: string;
  role: UserRole;
  content: string;
  timestamp: string;
  category: string;
  likes: number;
  comments: BlogComment[];
}

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    imageUrl: string;
    buttonText: string;
  };
  info: {
    title: string;
    text1: string;
    text2: string;
    imageUrl: string;
    bullets: string[];
  };
  about: {
    title: string;
    name: string;
    role: string;
    description: string;
    quote: string;
    imageUrl: string;
  };
  footer: {
    companyName: string;
    address: string;
    email: string;
    copyright: string;
  };
  settings: {
    notificationEmail: string;
  };
}

export type ViewState = 'HOME' | 'BOOKING' | 'ADMIN' | 'LOGIN';