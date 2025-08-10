import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getTrendingMovies, searchMovies, getMovieDetails } from '../api/tmdb'; 

// Async thunk to fetch trending movies from TMDB API
export const fetchTrendingMovies = createAsyncThunk(
  'movies/fetchTrending',
  getTrendingMovies
);

// Async thunk to search movies by query text
export const fetchSearchMovies = createAsyncThunk(
  'movies/fetchSearch',
  searchMovies
);

// Async thunk to fetch detailed info for a specific movie by ID
export const fetchMovieDetails = createAsyncThunk(
  'movies/fetchDetails',
  getMovieDetails
);

// Create slice for movies-related state and reducers
const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    trending: [],          // Stores list of trending movies
    searchResults: [],     // Stores list of movies from search results
    watchlist: [],         // Stores movies added to user's watchlist
    selectedMovie: null,   // Stores details of currently selected movie
    loading: false,        // Loading state for async actions
  },
  reducers: {
    // Clears the search results list
    clearSearch: (state) => {
      state.searchResults = [];
    },

    // Adds a movie to watchlist if not already present
    addToWatchlist: (state, action) => {
      const movie = action.payload;
      if (!state.watchlist.some(m => m.id === movie.id)) {
        state.watchlist.push(movie);
      }
    },

    // Removes a movie from watchlist by movie ID
    removeFromWatchlist: (state, action) => {
      const movieId = action.payload;
      state.watchlist = state.watchlist.filter(m => m.id !== movieId);
    },
  },
  extraReducers: (builder) => {
    builder
      // When fetchTrendingMovies starts, set loading true
      .addCase(fetchTrendingMovies.pending, (state) => {
        state.loading = true;
      })
      // On success, update trending movies and set loading false
      .addCase(fetchTrendingMovies.fulfilled, (state, action) => {
        state.trending = action.payload;
        state.loading = false;
      })
      // When fetchSearchMovies starts, set loading true
      .addCase(fetchSearchMovies.pending, (state) => {
        state.loading = true;
      })
      // On success, update search results and set loading false
      .addCase(fetchSearchMovies.fulfilled, (state, action) => {
        state.searchResults = action.payload;
        state.loading = false;
      })
      // When fetchMovieDetails starts, set loading true
      .addCase(fetchMovieDetails.pending, (state) => {
        state.loading = true;
      })
      // On success, update selected movie details and set loading false
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.selectedMovie = action.payload;
        state.loading = false;
      })
      // On failure, clear selected movie and set loading false
      .addCase(fetchMovieDetails.rejected, (state) => {
        state.loading = false;
        state.selectedMovie = null;
      });
  }
});

// Export action creators for use in components
export const { clearSearch, addToWatchlist, removeFromWatchlist } = moviesSlice.actions;

// Export reducer to configure the store
export default moviesSlice.reducer;
