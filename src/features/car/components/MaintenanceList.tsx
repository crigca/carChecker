import { useEffect } from 'react';
import { useCar } from '../hooks/useCar';
import type { IMaintenanceRecord, MaintenanceType } from '../../../types/global';
import './MaintenanceList.css';

// Etiquetas legibles para cada tipo de servicio
const TYPE_LABELS: Record<MaintenanceType, string> = {
  oil_change: 'Cambio de aceite',
  tire_rotation: 'Rotación de neumáticos',
  general_service: 'Service general',
  brake_service: 'Frenos',
  other: 'Otro'
};

interface IMaintenanceListProps {
  carId: string;
  onAddRecord: () => void;
}

const MaintenanceList = ({ carId, onAddRecord }: IMaintenanceListProps) => {
  const { maintenanceRecords, loadMaintenanceRecords, loading } = useCar();

  // Carga los registros cuando cambia el vehículo seleccionado
  useEffect(() => {
    loadMaintenanceRecords(carId);
  }, [carId, loadMaintenanceRecords]);

  // Ordena por fecha descendente
  const sorted = [...maintenanceRecords].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const formatDate = (dateStr: string): string => {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  const formatKm = (km: number): string => km.toLocaleString() + ' km';

  return (
    <div className="maintenance-list-container">
      <div className="maintenance-list-header">
        <h3 className="maintenance-list-title">Historial de mantenimiento</h3>
        <button className="maintenance-add-btn" onClick={onAddRecord}>
          + Agregar registro
        </button>
      </div>

      {loading && maintenanceRecords.length === 0 ? (
        <p className="maintenance-list-loading">Cargando...</p>
      ) : sorted.length === 0 ? (
        <div className="maintenance-list-empty">
          <p>Sin registros aún.</p>
          <p>Agregá el primer servicio de este vehículo.</p>
        </div>
      ) : (
        <ul className="maintenance-list">
          {sorted.map((record: IMaintenanceRecord) => (
            <li key={record.id} className="maintenance-item">
              <div className="maintenance-item-main">
                <span className="maintenance-item-type">{TYPE_LABELS[record.type]}</span>
                <span className="maintenance-item-km">{formatKm(record.kmAtService)}</span>
              </div>
              <div className="maintenance-item-sub">
                <span className="maintenance-item-date">{formatDate(record.date)}</span>
                {record.notes && (
                  <span className="maintenance-item-notes">{record.notes}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MaintenanceList;
