import { View, Text, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Map
      </Text>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 12.9716,
          longitude: 77.5946,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker
          coordinate={{
            latitude: 12.9716,
            longitude: 77.5946,
          }}
          title="Bengaluru"
          description="Map practice location"
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  title: {
    padding: 16,
    fontSize: 24,
    fontWeight: '700',
  },

  map: {
    flex: 1,
  },
});