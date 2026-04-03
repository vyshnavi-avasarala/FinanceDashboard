// screens/DashboardScreen.js
import React from 'react';
import { View, ScrollView, Button, StyleSheet } from 'react-native';
import SummaryCard from '../components/SummaryCard';

export default function DashboardScreen({ navigation }) {
  const salary = 50000;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.row}>
        <SummaryCard title="Total Balance" value="₹50,000" color="blue" />
        <SummaryCard title="Income" value="₹50,000" color="green" />
        <SummaryCard title="Expenses" value="₹63,000" color="red" />
      </View>
      <Button
        title="Go to Transactions"
        onPress={() => navigation.navigate('Transactions', { salary })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
});
