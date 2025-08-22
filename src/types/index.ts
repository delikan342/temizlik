export interface Area {
  id: string;
  name: string;
  zone: string;
  qrCode: string;
  createdAt: Date;
}

export interface CleaningReport {
  id: string;
  areaId: string;
  areaName: string;
  zone: string;
  rating: 'very-bad' | 'bad' | 'normal' | 'clean' | 'very-clean';
  notes: string;
  image?: string;
  timestamp: Date;
}

export interface User {
  isAuthenticated: boolean;
  isAdmin: boolean;
}