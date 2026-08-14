import { View, Text, StyleSheet } from 'react-native';

export default function NotificationsTab() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Notifications
      </Text>

      <Text style={styles.subtitle}>
        Your notifications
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