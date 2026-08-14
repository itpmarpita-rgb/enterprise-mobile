import { FlatList, View, Text, StyleSheet } from 'react-native';

const users = [
  {
    id: '1',
    name: 'Arpita',
    role: 'Mobile Developer',
  },
  {
    id: '2',
    name: 'Rahul',
    role: 'Software Engineer',
  },
  {
    id: '3',
    name: 'Priya',
    role: 'Product Manager',
  },
  {
    id: '4',
    name: 'Amit',
    role: 'Backend Developer',
  },
  {
    id: '5',
    name: 'Sneha',
    role: 'UI/UX Designer',
  },
  {
    id: '6',
    name: 'Rohit',
    role: 'DevOps Engineer',
  },
  {
    id: '7',
    name: 'Ananya',
    role: 'Business Analyst',
  },
  {
    id: '8',
    name: 'Vikram',
    role: 'Data Engineer',
  },
  {
    id: '9',
    name: 'Neha',
    role: 'QA Engineer',
  },
  {
    id: '10',
    name: 'Karan',
    role: 'Solution Architect',
  },
];
export default function FlatListScreen() {
  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>
            {item.name}
          </Text>

          <Text style={styles.role}>
            {item.role}
          </Text>
        </View>
      )}
      contentContainerStyle={styles.content}
    />
  );
}
const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 120,
  },

  card: {
    marginBottom: 12,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },

  name: {
    fontSize: 18,
    fontWeight: '600',
  },

  role: {
    marginTop: 6,
    fontSize: 14,
    color: '#64748B',
  },
});