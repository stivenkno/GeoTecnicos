// store/selectors/techniciansSelectors.ts
import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

// Basic selectors
export const selectAllTechnicians = (state: RootState) => state.technicians.technicians;
export const selectTechniciansLoading = (state: RootState) => state.technicians.loading;
export const selectTechniciansError = (state: RootState) => state.technicians.error;

// Memoized selectors with createSelector
export const selectAvailableTechnicians = createSelector(
  [selectAllTechnicians],
  (technicians) => technicians.filter(t => t.availability === 'Disponible')
);

export const selectBusyTechnicians = createSelector(
  [selectAllTechnicians],
  (technicians) => technicians.filter(t => t.availability === 'Ocupado')
);

export const selectTechniciansByStatus = createSelector(
  [selectAllTechnicians, (state: RootState, status: string) => status],
  (technicians, status) => technicians.filter(t => t.estado === status)
);

export const selectTechniciansInService = createSelector(
  [selectAllTechnicians],
  (technicians) => technicians.filter(t => t.estado === 'En Servicio')
);

export const selectTechnicianById = createSelector(
  [selectAllTechnicians, (state: RootState, technicianId: string) => technicianId],
  (technicians, technicianId) => technicians.find(t => t.id === technicianId)
);

// store/selectors/servicesSelectors.ts
export const selectAllServices = (state: RootState) => state.services.services;
export const selectServicesLoading = (state: RootState) => state.services.loading;
export const selectServicesError = (state: RootState) => state.services.error;
export const selectServicesFilters = (state: RootState) => state.services.filters;

export const selectServicesByStatus = createSelector(
  [selectAllServices, (state: RootState, status: string) => status],
  (services, status) => services.filter(s => s.estado === status)
);

export const selectServicesByTechnician = createSelector(
  [selectAllServices, (state: RootState, technicianId: string) => technicianId],
  (services, technicianId) => services.filter(s => s.tecnico === technicianId)
);

export const selectPendingServices = createSelector(
  [selectAllServices],
  (services) => services.filter(s => s.estado === 'Pendiente')
);

export const selectServicesByBranch = createSelector(
  [selectAllServices, (state: RootState, branch: string) => branch],
  (services, branch) => services.filter(s => s.sucursal === branch)
);

export const selectServicesStats = createSelector(
  [selectAllServices],
  (services) => {
    const total = services.length;
    const completed = services.filter(s => s.estado === 'Completado').length;
    const pending = services.filter(s => s.estado === 'Pendiente').length;
    const inProgress = services.filter(s => s.estado === 'En Progreso').length;
    
    return {
      total,
      completed,
      pending,
      inProgress,
      completionPercentage: total > 0 ? (completed / total) * 100 : 0,
    };
  }
);