import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function MovieCard({ movie, onPress, isInWatchlist }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
        style={styles.poster}
      />
      <Text style={styles.title} numberOfLines={1}>{movie.title}</Text>
      <Text style={styles.rating}>⭐ {movie.vote_average}</Text>
      {isInWatchlist && <View style={styles.watchlistBadge}><Text style={styles.badgeText}>Added</Text></View>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 140,
    margin: 10,
  },
  poster: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  title: {
    fontWeight: 'bold',
    marginTop: 5,
    color: '#fff',
  },
  rating: {
    color: '#ccc',
    fontSize: 12,
  },
  watchlistBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#00ff00',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
