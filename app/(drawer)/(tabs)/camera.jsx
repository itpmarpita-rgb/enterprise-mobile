import {
  View,
  Text,
  Pressable,
  Image,
  StyleSheet,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import { useState } from 'react';

export default function CameraScreen() {
  const [image, setImage] = useState(null);

  const openCamera = async () => {
    const permission =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert('Camera permission is required.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const openGallery = async () => {
    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Camera & Gallery
      </Text>

      <Text style={styles.subtitle}>
        ImagePicker Practice
      </Text>

      <View style={styles.buttons}>
        <Pressable
          style={styles.button}
          onPress={openCamera}
        >
          <Text style={styles.buttonText}>
            Open Camera
          </Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={openGallery}
        >
          <Text style={styles.buttonText}>
            Open Gallery
          </Text>
        </Pressable>
      </View>

      {image && (
        <Image
          source={{ uri: image }}
          style={styles.image}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },

  title: {
    marginTop: 40,
    fontSize: 28,
    fontWeight: '700',
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 32,
    fontSize: 16,
    color: '#64748B',
  },

  buttons: {
    width: '100%',
    gap: 12,
  },

  button: {
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 10,
    backgroundColor: '#2563EB',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  image: {
    width: 300,
    height: 300,
    marginTop: 30,
    borderRadius: 16,
  },
});