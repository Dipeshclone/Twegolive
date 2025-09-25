import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { API_ENDPOINTS } from '../constants';

export interface Reel {
  id: string;
  videoUrl: string;
  thumbnailUrl?: string;
  title: string;
  description?: string;
  author: {
    id: string;
    username: string;
    avatar?: string;
  };
  likes: number;
  comments: number;
  shares: number;
  duration: number;
  createdAt: string;
  isLiked?: boolean;
}

interface ReelsState {
  reels: Reel[];
  currentIndex: number;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;
}

const initialState: ReelsState = {
  reels: [],
  currentIndex: 0,
  loading: false,
  error: null,
  hasMore: true,
  page: 1,
};

// Mock data for testing
const mockReels: Reel[] = [
  {
    id: '1',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnailUrl: 'https://via.placeholder.com/300x400/FF6B6B/FFFFFF?text=Reel+1',
    title: 'Amazing Dance Moves',
    description: 'Check out these incredible dance moves!',
    author: {
      id: '1',
      username: 'dancer_pro',
      avatar: ''
    },
    likes: 1250,
    comments: 89,
    shares: 45,
    duration: 30,
    createdAt: new Date().toISOString(),
    isLiked: false,
  },
  {
    id: '2',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnailUrl: 'https://via.placeholder.com/300x400/4ECDC4/FFFFFF?text=Reel+2',
    title: 'Cooking Masterclass',
    description: 'Learn to cook like a pro!',
    author: {
      id: '2',
      username: 'chef_mike',
      avatar: ''
    },
    likes: 890,
    comments: 67,
    shares: 23,
    duration: 45,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    isLiked: true,
  },
  {
    id: '3',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnailUrl: 'https://via.placeholder.com/300x400/45B7D1/FFFFFF?text=Reel+3',
    title: 'Travel Adventure',
    description: 'Exploring beautiful destinations around the world',
    author: {
      id: '3',
      username: 'traveler_jane',
      avatar: ''
    },
    likes: 2100,
    comments: 156,
    shares: 78,
    duration: 60,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    isLiked: false,
  },
];

// Async thunks
export const fetchReels = createAsyncThunk(
  'reels/fetchReels',
  async (page: number = 1, { rejectWithValue }) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Return mock data for testing
      const startIndex = (page - 1) * 10;
      const endIndex = startIndex + 10;
      const pageReels = mockReels.slice(startIndex, endIndex);
      
      return {
        reels: pageReels,
        hasMore: endIndex < mockReels.length,
        page: page,
        totalCount: mockReels.length,
      };
    } catch (error: any) {
      return rejectWithValue('Failed to fetch reels');
    }
  }
);

export const likeReel = createAsyncThunk(
  'reels/likeReel',
  async (reelId: string, { rejectWithValue }) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock like response
      return { 
        reelId, 
        isLiked: Math.random() > 0.5, 
        likes: Math.floor(Math.random() * 1000) + 100 
      };
    } catch (error: any) {
      return rejectWithValue('Failed to like reel');
    }
  }
);

export const uploadReel = createAsyncThunk(
  'reels/uploadReel',
  async (reelData: FormData, { rejectWithValue }) => {
    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock upload response
      const newReel: Reel = {
        id: Date.now().toString(),
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        thumbnailUrl: 'https://via.placeholder.com/300x400/96CEB4/FFFFFF?text=New+Reel',
        title: 'My New Reel',
        description: 'Just uploaded this amazing content!',
        author: {
          id: '1',
          username: 'user',
          avatar: ''
        },
        likes: 0,
        comments: 0,
        shares: 0,
        duration: 30,
        createdAt: new Date().toISOString(),
        isLiked: false,
      };
      
      return newReel;
    } catch (error: any) {
      return rejectWithValue('Failed to upload reel');
    }
  }
);

const reelsSlice = createSlice({
  name: 'reels',
  initialState,
  reducers: {
    setCurrentIndex: (state, action: PayloadAction<number>) => {
      state.currentIndex = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetReels: (state) => {
      state.reels = [];
      state.currentIndex = 0;
      state.page = 1;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch reels
      .addCase(fetchReels.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReels.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.page === 1) {
          state.reels = action.payload.reels;
        } else {
          state.reels = [...state.reels, ...action.payload.reels];
        }
        state.hasMore = action.payload.hasMore;
        state.page = action.payload.page;
      })
      .addCase(fetchReels.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Like reel
      .addCase(likeReel.fulfilled, (state, action) => {
        const reel = state.reels.find(r => r.id === action.payload.reelId);
        if (reel) {
          reel.isLiked = action.payload.isLiked;
          reel.likes = action.payload.likes;
        }
      })
      // Upload reel
      .addCase(uploadReel.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadReel.fulfilled, (state, action) => {
        state.loading = false;
        state.reels.unshift(action.payload);
      })
      .addCase(uploadReel.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setCurrentIndex, clearError, resetReels } = reelsSlice.actions;
export default reelsSlice.reducer;
