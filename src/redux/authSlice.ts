import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { API_ENDPOINTS } from '../constants';
import axios from 'axios';

interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  splashCompleted: boolean;
  onboardingCompleted: boolean; // Added onboarding state
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: true, // Start with loading true to show splash
  error: null,
  splashCompleted: false,
  onboardingCompleted: false, // Added onboarding state
};

// Async thunks
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_ENDPOINTS.BASE_URL}, credentials`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      // Call logout API if needed
      return null;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Logout failed');
    }
  }
);

// Action to complete splash screen
export const completeSplash = createAsyncThunk(
  'auth/completeSplash',
  async () => {
    // Simulate splash screen duration
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return true;
  }
);

// Action to complete onboarding
export const completeOnboarding = createAsyncThunk(
  'auth/completeOnboarding',
  async () => {
    return true;
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCredentials: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    setSplashCompleted: (state) => {
      state.splashCompleted = true;
      state.loading = false;
    },
    setOnboardingCompleted: (state) => { // Added onboarding completion action
      state.onboardingCompleted = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // Complete splash
      .addCase(completeSplash.fulfilled, (state) => {
        state.splashCompleted = true;
        state.loading = false;
      })
      // Complete onboarding
      .addCase(completeOnboarding.fulfilled, (state) => {
        state.onboardingCompleted = true;
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export const { clearError, setCredentials, setSplashCompleted, setOnboardingCompleted } = authSlice.actions;
export default authSlice.reducer;
