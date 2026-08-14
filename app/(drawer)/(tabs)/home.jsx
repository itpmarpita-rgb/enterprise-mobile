import { ScrollView, View, Text, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Home</Text>

      <Text style={styles.subtitle}>Vertical ScrollView Practice</Text>
      <Text style={styles.sectionTitle}>Categories</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={true}
        style={styles.horizontalScroll}
        contentContainerStyle={styles.horizontalContent}
      >
        <View style={styles.categoryCard}>
          <Ionicons name="cash-outline" size={32} color="#2563EB" />
          <Text style={styles.categoryText}>Finance</Text>
        </View>

        <View style={styles.categoryCard}>
          <Ionicons name="cart-outline" size={32} color="#2563EB" />
          <Text style={styles.categoryText}>Sales</Text>
        </View>

        <View style={styles.categoryCard}>
          <Ionicons name="cart-outline" size={32} color="#2563EB" />
          <Text style={styles.categoryText}>Projects</Text>
        </View>

        <View style={styles.categoryCard}>
          <Ionicons name="cart-outline" size={32} color="#2563EB" />
          <Text style={styles.categoryText}>People</Text>
        </View>

        <View style={styles.categoryCard}>
          <Ionicons name="cart-outline" size={32} color="#2563EB" />
          <Text style={styles.categoryText}>Marketing</Text>
        </View>

        <View style={styles.categoryCard}>
          <Ionicons name="hardware-chip-outline" size={32} color="#2563EB" />
          <Text style={styles.categoryText}>Technology</Text>
        </View>
      </ScrollView>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Section 1</Text>
        <Text style={styles.cardText}>
          This is the first section of our scrollable screen.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Section 2</Text>
        <Text style={styles.cardText}>
          Keep scrolling down to see more content.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Section 3</Text>
        <Text style={styles.cardText}>
          ScrollView allows the entire content to move vertically.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Section 4</Text>
        <Text style={styles.cardText}>
          This section is further down the page.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Section 5</Text>
        <Text style={styles.cardText}>
          We are intentionally creating more content than the screen can
          display.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Section 6</Text>
        <Text style={styles.cardText}>
          Continue scrolling until you reach the bottom.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>End</Text>
        <Text style={styles.cardText}>
          You have reached the end of the ScrollView.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 24,
    fontSize: 16,
    color: "#64748B",
  },
  // Horizontal ScrollView
  sectionTitle: {
    marginBottom: 12,
    fontSize: 20,
    fontWeight: "600",
  },

  horizontalScroll: {
    marginBottom: 24,
  },

  horizontalContent: {
    gap: 12,
  },

  categoryCard: {
    width: 120,
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#E2E8F0",
  },

  categoryText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
  },

  // Vertical content cards
  card: {
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
  },

  cardText: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: "#64748B",
  },
});
