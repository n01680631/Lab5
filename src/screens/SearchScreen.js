import React, { useState } from 'react';
import { View, TextInput, FlatList, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSearchMovies } from '../redux/movieSlice'; // Thunk to search movies by text
import MovieCard from '../components/MovieCard'; // Card UI to display each movie

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState(''); // State to track user input in search bar
  const dispatch = useDispatch();

  // Get search results from Redux store
  const { searchResults } = useSelector(state => state.movies);

  // Called every time the user types in the input field
  const handleSearch = (text) => {
    setQuery(text); // Update local input state
    if (text.length > 2) {
      // Dispatch async search if query length is more than 2 characters
      dispatch(fetchSearchMovies(text));
    }
  };

  return (
    <View style={styles.container}>
      {/* Search Input Field */}
      <TextInput
        placeholder="Search movies..."
        placeholderTextColor="#aaa"
        style={styles.input}
        value={query}
        onChangeText={handleSearch}
      />

      {/* List of search results displayed in 2 columns */}
      <FlatList
        data={searchResults}
        keyExtractor={(item) => item.id.toString()} // Each item must have a unique key
        numColumns={2} // Display items in two columns
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onPress={() => navigation.navigate('Details', { id: item.id })} // Navigate to Details screen on press
          />
        )}
      />
    </View>
  );
}

// Styles for the screen layout
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', 
    padding: 10
  },
  input: {
    backgroundColor: '#222', 
    color: '#fff', 
    padding: 10,
    borderRadius: 8,
    marginBottom: 10
  }
});
