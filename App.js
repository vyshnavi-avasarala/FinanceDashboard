import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from './screens/DashboardScreen';
import TransactionsScreen from './screens/TransactionsScreen';
import InsightsScreen from './screens/InsightsScreen';
import LoginScreen from './screens/LoginScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [role, setRole] = useState(null); 

  // 👇 Shared transactions state for all users
  const [transactions, setTransactions] = useState([
    { id: '1', date: '2026-01-05', amount: '12000', category: 'Rent', type: 'expense', description: 'House Rent Jan' },
    { id: '2', date: '2026-01-10', amount: '25000', category: 'Shopping', type: 'expense', description: 'Shoes from Nike' },
    { id: '3', date: '2026-02-02', amount: '13000', category: 'Rent', type: 'expense', description: 'House Rent Feb' },
    { id: '4', date: '2026-02-15', amount: '4000', category: 'Travel', type: 'expense', description: 'Train tickets to Delhi' },
    { id: '5', date: '2026-03-01', amount: '14000', category: 'Rent', type: 'expense', description: 'House Rent Mar' },
    { id: '6', date: '2026-03-12', amount: '3500', category: 'Shopping', type: 'expense', description: 'Mobile accessories' },
    { id: '7', date: '2026-04-01', amount: '15000', category: 'Rent', type: 'expense', description: 'House Rent Apr' },
    { id: '8', date: '2026-04-05', amount: '2000', category: 'Travel', type: 'expense', description: 'Tickets to Bangalore' },
    { id: '9', date: '2026-04-10', amount: '3000', category: 'Shopping', type: 'expense', description: 'Earrings from Myntra' },
  ]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [...prev, transaction]);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login">
          {props => <LoginScreen {...props} setRole={setRole} />}
        </Stack.Screen>

        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen} 
          options={{ title: 'Finance Dashboard' }}
        />

        <Stack.Screen name="Transactions" options={{ title: 'Transactions' }}>
          {props => (
            <TransactionsScreen
              {...props}
              role={role}
              transactions={transactions}   // 👈 shared data
              addTransaction={addTransaction} // 👈 shared updater
            />
          )}
        </Stack.Screen>

        <Stack.Screen 
          name="Insights" 
          component={InsightsScreen} 
          options={{ title: 'Insights & Analysis' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
