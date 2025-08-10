import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; 
import { createNativeStackNavigator } from '@react-navigation/native-stack'; 
import WatchlistScreen from '../screens/WatchlistScreen'; 

import HomeScreen from '../screens/HomeScreen'; 
import DetailsScreen from '../screens/DetailsScreen'; 
import SearchScreen from '../screens/SearchScreen'; 

const Tab = createBottomTabNavigator(); // Create bottom tab navigator instance
const Stack = createNativeStackNavigator(); // Create stack navigator instance

// Stack navigator for Home tab, includes Home and Details screens
function HomeStack() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: true, // Show header on each screen
        contentStyle: { backgroundColor: '#121212' }, // Dark background color for screens
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

// Stack navigator for Search tab, includes Search and Details screens
function SearchStack() {
  return (
    <Stack.Navigator
      initialRouteName="Search"
      screenOptions={{
        headerShown: true, // Show header on each screen
        contentStyle: { backgroundColor: '#121212' }, // Dark background color for screens
      }}
    >
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

// Main navigator combining the tabs: Home, Search, and Watchlist
export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: { backgroundColor: '#121212' }, // Background color of tab bar
        tabBarActiveTintColor: '#61dafb', // Color of active tab icon/text
        tabBarInactiveTintColor: '#888', // Color of inactive tab icon/text
        headerShown: false, // Hide header for tabs (handled in stacks)
      }}
    >
      {/* Home tab pointing to HomeStack navigator */}
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />

      {/* Search tab pointing to SearchStack navigator */}
      <Tab.Screen name="SearchTab" component={SearchStack} options={{ title: 'Search' }} />

      {/* Watchlist tab showing the watchlist screen directly */}
      <Tab.Screen
        name="WatchlistTab"
        component={WatchlistScreen}
        options={{ title: 'Watchlist' }}
      />
    </Tab.Navigator>
  );
}
