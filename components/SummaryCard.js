// components/SummaryCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SummaryCard({ title, value, color }) {
  return (
    <View style={[styles.card, { borderColor: color }]}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.value, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 8,
    margin: 6,
    borderWidth: 2,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 14,
    color: '#555',
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
