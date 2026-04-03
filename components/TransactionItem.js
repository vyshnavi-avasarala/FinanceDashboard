// components/TransactionItem.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TransactionItem({ date, amount, type, salary, description }) {
  const amountNum = parseFloat(amount);

  let amountStyle = styles.normal;
  if (type === 'income') {
    amountStyle = styles.income; // green
  } else {
    if (amountNum > salary) {
      amountStyle = styles.expenseHigh; // red → exceeds salary
    } else if (amountNum > salary * 0.7) {
      amountStyle = styles.expenseUnsafe; // orange → unsafe but coverable
    } else {
      amountStyle = styles.expenseNormal; // blue → manageable
    }
  }

  return (
    <View style={styles.item}>
      <View style={styles.row}>
        <Text style={styles.date}>{date}</Text>
        <Text style={[styles.amount, amountStyle]}>
          {type === 'income' ? `+₹${amount}` : `-₹${amount}`}
        </Text>
      </View>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 12,
    marginVertical: 6,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: {
    fontSize: 14,
    color: '#555',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  income: { color: 'green' },
  expenseNormal: { color: 'blue' },
  expenseUnsafe: { color: 'orange', fontWeight: 'bold' },
  expenseHigh: { color: 'red', fontWeight: 'bold' },
  normal: { color: '#333' },
  description: {
    fontSize: 14,
    color: '#222',
    marginTop: 4,
  },
});
