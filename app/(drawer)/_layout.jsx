import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Home',
          headerShown: true,
        }}
      />

      <Drawer.Screen
        name="settings"
        options={{
          title: 'Settings',
        }}
      />

      <Drawer.Screen
        name="about"
        options={{
          title: 'About',
        }}
      />
    </Drawer>
  );
}