import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Motohub 🚘</Text>
      <Text style={styles.subheading}>Find and list vehicles easily</Text>

      {/* This is where we’ll put the vehicle list later */}
      <View style={styles.placeholderBox}>
        <Text style={styles.placeholderText}>Vehicle listings coming soon...</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',

  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subheading: {
    fontSize: 16,
    color: '#555',
    marginBottom: 30,
  },
  placeholderBox: {
    backgroundColor: '#f2f2f2',
    padding: 20,
    borderRadius: 10,
  },
  placeholderText: {
    color: '#999',
    fontSize: 14,
  },
});
