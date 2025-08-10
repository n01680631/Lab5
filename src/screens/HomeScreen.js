import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTrendingMovies } from '../redux/movieSlice'; // Import the thunk to fetch trending movies
import MovieCard from '../components/MovieCard'; // Component to display each movie card

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();

  // Access trending movies and loading status from Redux store
  const { trending, loading } = useSelector(state => state.movies);

  // Fetch trending movies on component mount
  useEffect(() => {
    dispatch(fetchTrendingMovies());
  }, []);

  return (
    <View style={styles.container}>
      {/* Heading Text */}
      <Text style={styles.heading}>Trending Movies</Text>

      {/* Show loading spinner if loading is true */}
      {loading ? (
        <ActivityIndicator size="large" color="#fff" />
      ) : (
        // Display list of movies using FlatList
        <FlatList
          data={trending} // Array of trending movies
          keyExtractor={(item) => item.id.toString()} // Unique key for each item
          numColumns={2} // Display movies in 2 columns
          renderItem={({ item }) => (
            // Render movie card and navigate to Details on press
            <MovieCard 
              movie={item} 
              onPress={() => navigation.navigate('Details', { id: item.id })} 
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#121212', 
    padding: 10 
  },
  heading: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#fff', 
    marginBottom: 10 
  }
});
