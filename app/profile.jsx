import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
    const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Profile
      </Text>

      <Text style={styles.subtitle}>
        Profile Screen
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/')}
      >
        <Text style={styles.buttonText}>
          Go to Home
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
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
  button: {
  marginTop: 24,
  paddingHorizontal: 24,
  paddingVertical: 14,
  borderRadius: 10,
  backgroundColor: '#2563EB',
},

buttonText: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: '600',
},
});
