import type { IMaintenanceRecord } from '../../../types/global';
import type { IMaintenanceFormData } from '../types/carTypes';
import { MockStorage } from '../../../shared/services/mockStorage';

class MaintenanceService {
  private readonly ENTITY_KEY = 'maintenance';

  private generateId(): string {
    return `maint_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Clave compuesta para separar registros por usuario y vehículo
  private getStorageKey(userId: string, carId: string): string {
    return `${userId}_${carId}`;
  }

  async save(formData: IMaintenanceFormData, carId: string, userId: string): Promise<IMaintenanceRecord> {
    await new Promise(resolve => setTimeout(resolve, 300));

    const record: IMaintenanceRecord = {
      id: this.generateId(),
      carId,
      userId,
      date: formData.date,
      type: formData.type,
      kmAtService: formData.kmAtService,
      notes: formData.notes?.trim() || undefined,
      createdAt: new Date()
    };

    const existing = await this.loadByCarId(carId, userId);
    MockStorage.save(this.ENTITY_KEY, [...existing, record], this.getStorageKey(userId, carId));
    return record;
  }

  async loadByCarId(carId: string, userId: string): Promise<IMaintenanceRecord[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return MockStorage.load<IMaintenanceRecord[]>(this.ENTITY_KEY, this.getStorageKey(userId, carId)) || [];
  }

  async deleteByCarId(carId: string, userId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 200));
    MockStorage.remove(this.ENTITY_KEY, this.getStorageKey(userId, carId));
  }
}

export const maintenanceService = new MaintenanceService();
