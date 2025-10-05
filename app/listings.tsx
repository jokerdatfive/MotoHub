import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useState } from 'react';
import CarSearchScreen from './Tabs/carSearch';
import NewsScreen from './Tabs/news';
import ProfileScreen from './Tabs/profile';

import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const Tab = createBottomTabNavigator();

const vehicleTypes = ['All', 'Sedan', 'Truck', 'SUV', 'Hatchback'];

const dummyVehicles = [
  {
    id: '1',
    title: 'Toyota Corolla',
    price: '$8,500',
    image: require('@/assets/images/corolla.jpg'),
    discount: '-10%',
  },
  {
    id: '2',
    title: 'Honda Fit',
    price: '$5,900',
    image: require('@/assets/images/fit.jpg'),
  },
  {
    id: '3',
    title: 'Ford Ranger',
    price: '$14,000',
    image: require('@/assets/images/ranger.jpg'),
    discount: '-5%',
  },
];

function ListingsScreen() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVehicles = dummyVehicles.filter(vehicle =>
    vehicle.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderVehicle = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>{item.price}</Text>
      {item.discount && <Text style={styles.discount}>{item.discount}</Text>}
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.container}>
        {/* Search */}
        <TextInput
          placeholder="Search for cars..."
          style={styles.searchInput}
          value={searchTerm}
          onChangeText={setSearchTerm}
        />

        {/* Filter Bar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterBar}
          contentContainerStyle={styles.filterBarContent}
        >
          {vehicleTypes.map(type => (
            <TouchableOpacity
              key={type}
              onPress={() => setActiveFilter(type)}
              style={[
                styles.filterButton,
                activeFilter === type && styles.activeFilterButton,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === type && styles.activeFilterText,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Grid */}
        <FlatList
          data={filteredVehicles}
          renderItem={renderVehicle}
          keyExtractor={item => item.id}
          numColumns={1}
          //columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      </View>
    </SafeAreaView>
  );
}

function MyTabs() {
  // Import your local icons
  const icons = {
    Discover: require('@/assets/icons/home.png'),
    Search: require('@/assets/icons/search.png'),
    News: require('@/assets/icons/news.png'),
    Profile: require('@/assets/icons/profile.png'),
  };

  type RouteName = 'Discover' | 'Search' | 'News' | 'Profile';

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size, focused }) => {
          // Use local image icons
          const iconSource = icons[route.name as RouteName];
          return (
            <Image
              source={iconSource}
              style={{
                width: size,
                height: size,
                tintColor: focused ? color : '#888',
                resizeMode: 'contain',
              }}
            />
          );
        },
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="Discover" component={ListingsScreen} />
      <Tab.Screen name="Search" component={CarSearchScreen} />
      <Tab.Screen name="News" component={NewsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default MyTabs;

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 8, paddingTop: 10, backgroundColor: '#fff' },
  header: { fontSize: 26, fontWeight: 'bold', marginBottom: 16 },
  searchInput: {
    backgroundColor: '#f0f0f0',
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
  },
  filterBar: {
    marginBottom: 16,
    maxHeight: 32,
    padding: 8
  },
  filterBarContent: {
    alignItems: 'center',
  },
  filterButton: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    backgroundColor: '#eee',
    borderRadius: 16,
    marginRight: 8,
    height: 28,
    justifyContent: 'center',
  },
  activeFilterButton: {
    backgroundColor: '#007bff',
  },
  filterText: {
    color: '#555',
    fontSize: 12,
  },
  activeFilterText: {
    color: '#fff',
    fontSize: 12,
  },
  card: {
    width: '100%',
    aspectRatio: 1, // Makes the card square
    backgroundColor: '#fafafa',
    borderRadius: 5,
    marginBottom: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-start',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: '100%',
    height: '70%', // Take most of the card
    resizeMode: 'cover',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    marginTop: 8,
    textAlign: 'center',
  },
  price: {
    fontSize: 15,
    color: '#333',
    paddingHorizontal: 8,
    marginTop: 4,
    textAlign: 'center',
  },
  discount: {
    fontSize: 13,
    color: '#ff3e3e',
    paddingHorizontal: 8,
    marginTop: 2,
    textAlign: 'center',
  },
});