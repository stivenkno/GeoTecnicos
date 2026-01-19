// store/slices/servicesSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Service } from '@/types';

interface ServicesState {
  services: Service[];
  loading: boolean;
  error: string | null;
  selectedService: Service | null;
  filters: {
    estado?: string;
    tecnico?: string;
    sucursal?: string;
    fechaDesde?: string;
    fechaHasta?: string;
  };
}

const initialState: ServicesState = {
  services: [],
  loading: false,
  error: null,
  selectedService: null,
  filters: {},
};

// Async thunks
export const fetchServices = createAsyncThunk<
  Service[],
  ServicesState['filters'] | undefined
>(
  'services/fetchServices',
  async (filters, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams();

      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value) params.append(key, value);
        });
      }

      const basicAuth = btoa('stivencano931@gmail.com:123456');

      const response = await fetch(
        `https://sgmsk-pruebas.sigmapro.work/servicio-api?${params.toString()}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Basic ${basicAuth}`,
            Accept: 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error ${response.status}`);
      }

      const data = await response.json();


      return data.items ?? [];
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Unknown error'
      );
    }
  }
);



export const fetchServiceById = createAsyncThunk<Service, string>(
  'services/fetchServiceById',
  async (id, { rejectWithValue }) => {
    try {
      const basicAuth = btoa('stivencano931@gmail.com:123456');

      const response = await fetch(
        `https://sgmsk-pruebas.sigmapro.work/servicio-api/find-service/${id}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Basic ${basicAuth}`,
            Accept: 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error ${response.status}`);
      }

      const data = await response.json();
      return data.servicio as Service;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Unknown error'
      );
    }
  }
);

export const createService = createAsyncThunk(
  'services/createService',
  async (service: Omit<Service, 'id'>, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(service),
      });
      if (!response.ok) throw new Error('Error creating service');
      const data = await response.json();
      return data as Service;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

export const updateService = createAsyncThunk(
  'services/updateService',
  async (service: Service, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/services/${service.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(service),
      });
      if (!response.ok) throw new Error('Error updating service');
      const data = await response.json();
      return data as Service;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

export const deleteService = createAsyncThunk(
  'services/deleteService',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/services/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Error deleting service');
      return id;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

export const assignTechnicianToService = createAsyncThunk(
  'services/assignTechnician',
  async ({ serviceId, technicianId }: { serviceId: string; technicianId: string }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/services/${serviceId}/assign`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ technicianId }),
      });
      if (!response.ok) throw new Error('Error assigning technician');
      const data = await response.json();
      return data as Service;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    setSelectedService: (state, action: PayloadAction<Service | null>) => {
      state.selectedService = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    setFilters: (state, action: PayloadAction<ServicesState['filters']>) => {
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {};
    },
    updateServiceStatus: (state, action: PayloadAction<{ id: string; estado: string }>) => {
      //const service = state.services.find(s => s.id === action.payload.id);
      // if (service) {
      //service.estado = action.payload.estado;
      //}
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all services
      .addCase(fetchServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch single service
      .addCase(fetchServiceById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServiceById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedService = action.payload;
      })
      .addCase(fetchServiceById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create service
      .addCase(createService.fulfilled, (state, action) => {
        state.services.push(action.payload);
      })
      // Update service
      .addCase(updateService.fulfilled, (state, action) => {
        const index = state.services.findIndex(s => s.id === action.payload.id);
        if (index !== -1) {
          state.services[index] = action.payload;
        }
        if (state.selectedService?.id === action.payload.id) {
          state.selectedService = action.payload;
        }
      })
      // Delete service
      .addCase(deleteService.fulfilled, (state, action) => {
        //state.services = state.services.filter(s => s.id !== action.payload);
        // if (state.selectedService?.id === action.payload) {
        //   state.selectedService = null;
        // }
      })
      // Assign technician
      .addCase(assignTechnicianToService.fulfilled, (state, action) => {
        const index = state.services.findIndex(s => s.id === action.payload.id);
        if (index !== -1) {
          state.services[index] = action.payload;
        }
      });
  },
});

export const {
  setSelectedService,
  clearError,
  setFilters,
  clearFilters,
  updateServiceStatus
} = servicesSlice.actions;

export default servicesSlice.reducer;