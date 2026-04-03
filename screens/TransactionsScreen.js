import React, { useState } from 'react';
import { View, TextInput, FlatList, StyleSheet, Button, Text } from 'react-native';
import TransactionItem from '../components/TransactionItem';

export default function TransactionsScreen({ navigation, role, transactions, addTransaction }) {
  const [search, setSearch] = useState('');
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  const filteredData = transactions.filter(
    item =>
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.date.includes(search)
  );

  const handleAdd = () => {
    if (!date || !amount || !category || !description) return;
    const newTransaction = {
      id: (transactions.length + 1).toString(),
      date,
      amount,
      category,
      type: 'expense',
      description,
    };
    addTransaction(newTransaction);

    setDate('');
    setAmount('');
    setCategory('');
    setDescription('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search by description, category or date..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TransactionItem
            date={item.date}
            amount={item.amount}
            type={item.type}
            description={item.description}
          />
        )}
      />

      <Button
        title="Go to Insights"
        onPress={() => navigation.navigate('Insights', { transactions: filteredData })}
      />

      {role === 'admin' && (
        <View style={styles.form}>
          <Text style={styles.formTitle}>Add Transaction</Text>
          <TextInput
            style={styles.input}
            placeholder="Date (YYYY-MM-DD)"
            placeholderTextColor="#888"
            value={date}
            onChangeText={setDate}
          />
          <TextInput
            style={styles.input}
            placeholder="Amount"
            placeholderTextColor="#888"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Category"
            placeholderTextColor="#888"
            value={category}
            onChangeText={setCategory}
          />
          <TextInput
            style={styles.input}
            placeholder="Description"
            placeholderTextColor="#888"
            value={description}
            onChangeText={setDescription}
          />
          <Button title="Save Transaction" onPress={handleAdd} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  search: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  form: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  formTitle: { fontSize: 18, marginBottom: 10, fontWeight: 'bold' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 10,
    borderRadius: 5,
  },
});
