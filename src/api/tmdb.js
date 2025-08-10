const API_KEY = 'c6374f1eba9c73f0f9e651133670c4d6'; 
const BASE_URL = 'https://api.themoviedb.org/3';

// These functions interact with the TMDB API to fetch trending movies, search results, and detailed info

// Fetch trending movies for the week from TMDB
export async function getTrendingMovies() {
  try {
    const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
    const data = await response.json();
    // Return the list of movie results or an empty array if none
    return data.results || [];
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return []; // Return empty array on error to avoid breaking the UI
  }
}

// Search for movies using a query string
export async function searchMovies(query) {
  try {
    // URL encode the query to handle spaces and special characters
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );
    const data = await response.json();
    // Return matching movie results or an empty array if none
    return data.results || [];
  } catch (error) {
    console.error('Error searching movies:', error);
    return []; // Return empty array on error
  }
}

// Get full movie details by ID (used for DetailsScreen)
export async function getMovieDetails(id) {
  try {
    const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
    const data = await response.json();
    return data; // Return full movie object
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null; // Return null on error so UI can handle it safely
  }
}
