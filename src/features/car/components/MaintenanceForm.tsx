import React, { useState, useEffect } from 'react';
import { useCar } from '../hooks/useCar';
import type { MaintenanceType } from '../../../types/global';
import type { IMaintenanceFormData, IMaintenanceFormErrors } from '../types/carTypes';
import './MaintenanceForm.css';

const TYPE_OPTIONS: { value: MaintenanceType; label: string }[] = [
  { value: 'oil_change', label: 'Cambio de aceite' },
  { value: 'tire_rotation', label: 'Rotación de neumáticos' },
  { value: 'general_service', label: 'Service general' },
  { value: 'brake_service', label: 'Frenos' },
  { value: 'other', label: 'Otro' }
];

interface IMaintenanceFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const MaintenanceForm = ({ onSuccess, onCancel }: IMaintenanceFormProps) => {
  const { selectedCar, saveMaintenanceRecord, loading, error, clearError } = useCar();

  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<IMaintenanceFormData>({
    date: today,
    type: 'oil_change',
    kmAtService: selectedCar?.currentKm ?? 0,
    notes: ''
  });

  const [errors, setErrors] = useState<IMaintenanceFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    clearError();
  }, [clearError]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'kmAtService' ? Number(value) : value
    }));
    if (errors[name as keyof IMaintenanceFormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: IMaintenanceFormErrors = {};

    if (!formData.date) {
      newErrors.date = 'La fecha es obligatoria';
    }

    if (formData.kmAtService < 0) {
      newErrors.kmAtService = 'Los kilómetros no pueden ser negativos';
    } else if (formData.kmAtService > 999999) {
      newErrors.kmAtService = 'El valor de kilómetros es muy alto';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCar || !validate()) return;

    setIsSubmitting(true);
    try {
      await saveMaintenanceRecord(formData, selectedCar.id);
      onSuccess();
    } catch {
      setErrors({ general: 'No se pudo guardar el registro. Intentá de nuevo.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!selectedCar) return null;

  return (
    <div className="maintenance-form-container">
      <div className="maintenance-form-header">
        <h2>Nuevo registro de mantenimiento</h2>
        <p>{selectedCar.brand} {selectedCar.model} ({selectedCar.year})</p>
      </div>

      <form className="maintenance-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="type" className="form-label">Tipo de servicio *</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="form-select"
            disabled={isSubmitting}
          >
            {TYPE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date" className="form-label">Fecha *</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={`form-input ${errors.date ? 'form-input-error' : ''}`}
              max={today}
              disabled={isSubmitting}
            />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="kmAtService" className="form-label">Kilómetros al momento *</label>
            <input
              type="number"
              id="kmAtService"
              name="kmAtService"
              value={formData.kmAtService}
              onChange={handleChange}
              className={`form-input ${errors.kmAtService ? 'form-input-error' : ''}`}
              min="0"
              max="999999"
              disabled={isSubmitting}
            />
            {errors.kmAtService && <span className="form-error">{errors.kmAtService}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="notes" className="form-label">Notas (opcional)</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="form-textarea"
            placeholder="Ej: Cambio con filtro incluido, próximo service a los 10.000 km..."
            rows={3}
            disabled={isSubmitting}
          />
        </div>

        {(error || errors.general) && (
          <div className="form-error-general">{error || errors.general}</div>
        )}

        <div className="form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary"
            disabled={loading || isSubmitting}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || isSubmitting}
          >
            {isSubmitting ? 'Guardando...' : 'Guardar registro'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MaintenanceForm;
