import { View, Text, StyleSheet } from 'react-native';

export default function NetworkTab() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My Network
      </Text>

      <Text style={styles.subtitle}>
        Network Tab
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
  },

  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#64748B',
  },
});