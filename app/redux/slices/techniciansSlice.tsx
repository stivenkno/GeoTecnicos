// store/slices/techniciansSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Technician } from '@/types';

interface TechniciansState {
  technicians: Technician[];
  loading: boolean;
  error: string | null;
  selectedTechnician: Technician | null;
}

const initialState: TechniciansState = {
  technicians: [],
  loading: false,
  error: null,
  selectedTechnician: null,
};

export const fetchTechnicians = createAsyncThunk<Technician[]>(
  'technicians/fetchTechnicians',
  async (_, { rejectWithValue }) => {
    try {
      const basicAuth = btoa('stivencano931@gmail.com:123456');

      const response = await fetch(
        'https://sgmsk-pruebas.sigmapro.work/tecnico-api/listar',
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
      return data as Technician[];
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Unknown error'
      );
    }
  }
);

export const fetchTechnicianById = createAsyncThunk<Technician, string>(
  'technicians/fetchTechnicianById',
  async (id, { rejectWithValue }) => {
    try {
      const basicAuth = btoa('stivencano931@gmail.com:123456');

      const response = await fetch(
        `https://sgmsk-pruebas.sigmapro.work/tecnico-api/view/${id}`,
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
      return data.tecnico as Technician;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Unknown error'
      );
    }
  }
);

export const createTechnician = createAsyncThunk(
  'technicians/createTechnician',
  async (technician: Omit<Technician, 'id'>, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/technicians', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(technician),
      });
      if (!response.ok) throw new Error('Error creating technician');
      const data = await response.json();
      return data as Technician;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

export const updateTechnician = createAsyncThunk(
  'technicians/updateTechnician',
  async (technician: Technician, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/technicians/${technician.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(technician),
      });
      if (!response.ok) throw new Error('Error updating technician');
      const data = await response.json();
      return data as Technician;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

export const deleteTechnician = createAsyncThunk(
  'technicians/deleteTechnician',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/technicians/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Error deleting technician');
      return id;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

const techniciansSlice = createSlice({
  name: 'technicians',
  initialState,
  reducers: {
    setSelectedTechnician: (state, action: PayloadAction<Technician | null>) => {
      state.selectedTechnician = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    updateTechnicianAvailability: (state, action: PayloadAction<{ id: string; availability: string }>) => {
      const technician = state.technicians.find(t => t.id === action.payload.id);
      if (technician) {
        //technician.availability = action.payload.availability;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all technicians
      .addCase(fetchTechnicians.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTechnicians.fulfilled, (state, action) => {
        state.loading = false;
        state.technicians = action.payload;
      })
      .addCase(fetchTechnicians.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch single technician
      .addCase(fetchTechnicianById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTechnicianById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedTechnician = action.payload;
      })
      .addCase(fetchTechnicianById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create technician
      .addCase(createTechnician.fulfilled, (state, action) => {
        state.technicians.push(action.payload);
      })
      // Update technician
      .addCase(updateTechnician.fulfilled, (state, action) => {
        const index = state.technicians.findIndex(t => t.id === action.payload.id);
        if (index !== -1) {
          state.technicians[index] = action.payload;
        }
        if (state.selectedTechnician?.id === action.payload.id) {
          state.selectedTechnician = action.payload;
        }
      })
      // Delete technician
      .addCase(deleteTechnician.fulfilled, (state, action) => {
        state.technicians = state.technicians.filter(t => t.id !== action.payload);
        if (state.selectedTechnician?.id === action.payload) {
          state.selectedTechnician = null;
        }
      });
  },
});

export const { setSelectedTechnician, clearError, updateTechnicianAvailability } = techniciansSlice.actions;
export default techniciansSlice.reducer;