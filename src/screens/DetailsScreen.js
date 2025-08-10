import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TextInput,
  Button,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails, addToWatchlist, removeFromWatchlist } from '../redux/movieSlice';

export default function DetailsScreen({ route }) {
  const { id } = route.params; // Get movie ID from navigation params
  const dispatch = useDispatch();

  // Access movie details and watchlist from Redux store
  const { selectedMovie, watchlist } = useSelector(state => state.movies);

  // Local state for managing the review text input and list of reviews
  const [reviewText, setReviewText] = useState('');
  const [reviews, setReviews] = useState([]);

  // Ref to manage TextInput focus control
  const inputRef = useRef(null);

  // Fetch movie details on mount or when the movie ID changes
  useEffect(() => {
    dispatch(fetchMovieDetails(id));
  }, [id]);

  // If movie details haven't loaded yet, render nothing (could add loading here)
  if (!selectedMovie) return null;

  // Check if movie is already in watchlist (to toggle button text and logic)
  const isInWatchlist = watchlist.some(m => m.id === selectedMovie.id);

  // Add a review to the local reviews array
  const handleAddReview = () => {
    if (!reviewText.trim()) return; // Ignore empty input

    // Append the new review with a unique id (timestamp)
    setReviews(prev => [...prev, { id: Date.now().toString(), text: reviewText }]);
    setReviewText(''); // Clear input field

    // Keep keyboard open and focus input for quick multiple reviews
    inputRef.current?.focus();
  };

  // Add or remove movie from watchlist and show an alert
  const handleWatchlistToggle = () => {
    if (isInWatchlist) {
      dispatch(removeFromWatchlist(selectedMovie.id));
      Alert.alert('Removed from watchlist');
    } else {
      dispatch(addToWatchlist(selectedMovie));
      Alert.alert('Added to watchlist');
    }
  };

  // Render function for individual review item in the list
  const renderReview = ({ item }) => (
    <View style={styles.reviewItem}>
      <Text style={{ color: '#eee' }}>{item.text}</Text>
    </View>
  );

  return (
    // KeyboardAvoidingView adjusts UI so keyboard doesn’t cover inputs
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0} // Offset for header/status bar
    >
      {/* Dismiss keyboard when tapping outside TextInput */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          {/* FlatList to display movie info + reviews */}
          <FlatList
            data={reviews} // List of reviews shown here
            keyExtractor={item => item.id} // Unique keys for each review
            renderItem={renderReview} // How each review looks
            ListEmptyComponent={
              <Text style={styles.noReviews}>No reviews yet.</Text>
            } // Placeholder if no reviews yet
            ListHeaderComponent={
              <>
                {/* Movie poster image */}
                <Image
                  source={{ uri: `https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}` }}
                  style={styles.poster}
                />
                {/* Movie title */}
                <Text style={styles.title}>{selectedMovie.title}</Text>
                {/* Rating and release date */}
                <Text style={styles.info}>⭐ {selectedMovie.vote_average} | {selectedMovie.release_date}</Text>
                {/* Movie overview text */}
                <Text style={styles.overview}>{selectedMovie.overview}</Text>
                {/* Watchlist toggle button */}
                <View style={styles.watchlistButton}>
                  <Button
                    title={isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
                    onPress={handleWatchlistToggle}
                  />
                </View>
                {/* Section title for reviews */}
                <Text style={styles.sectionTitle}>Reviews</Text>
              </>
            }
            // Extra padding at bottom so last reviews aren’t hidden behind input bar
            contentContainerStyle={{ paddingBottom: 160, paddingTop: 10 }}
            keyboardShouldPersistTaps="handled" // Allow tapping buttons while keyboard open
          />

          {/* Input area for writing and submitting reviews */}
          <View style={styles.inputContainer}>
            <TextInput
              ref={inputRef} // Allows programmatic focus control
              style={styles.input}
              placeholder="Write your review..."
              placeholderTextColor="#888"
              value={reviewText}
              onChangeText={setReviewText}
              multiline // Allow multiple lines in review
              returnKeyType="done"
              onSubmitEditing={handleAddReview} // Submit on keyboard "done"
              blurOnSubmit={false} // Keep keyboard open after submit
            />
            <Button title="Add Review" onPress={handleAddReview} />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
    backgroundColor: '#121212',
  },
  container: {
    flex: 1,
  },
  poster: {
    width: '100%',
    height: 400,
    borderRadius: 8,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  info: {
    color: '#ccc',
    marginBottom: 10,
  },
  overview: {
    color: '#fff',
    lineHeight: 20,
  },
  watchlistButton: {
    marginVertical: 10,
    width: '60%',
    alignSelf: 'center',
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 10,
    marginTop: 15,
  },
  reviewItem: {
    backgroundColor: '#222',
    padding: 10,
    marginBottom: 8,
    marginHorizontal: 10,
    borderRadius: 6,
  },
  noReviews: {
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
  },
  inputContainer: {
    padding: 10,
    backgroundColor: '#121212',
    borderTopColor: '#333',
    borderTopWidth: 1,
    flexDirection: 'row', 
    alignItems: 'center',
  },
  input: {
    flex: 1, 
    borderColor: '#555',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    color: '#fff',
    marginRight: 10,
    minHeight: 40,
    maxHeight: 100,
  },
});
