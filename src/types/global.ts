// Global interfaces for the application
export interface IUser {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface ICar {
  id: string;
  userId: string;
  brand: string;
  model: string;
  year: number;
  currentKm: number;
  fuelType: 'diesel' | 'gasoline';
  licensePlate?: string;
  createdAt: Date;
}

export type MaintenanceType = 'oil_change' | 'tire_rotation' | 'general_service' | 'brake_service' | 'other';

export interface IMaintenanceRecord {
  id: string;
  carId: string;
  userId: string;
  date: string;
  type: MaintenanceType;
  kmAtService: number;
  notes?: string;
  createdAt: Date;
}

