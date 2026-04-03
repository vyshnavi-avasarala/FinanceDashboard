// screens/InsightsScreen.js
import React from 'react';
import { ScrollView, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart, BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

export default function InsightsScreen({ route }) {
  const { transactions } = route.params;

  // Group by category for Pie Chart
  const groupedByCategory = transactions.reduce((acc, tx) => {
    if (tx.type === 'expense') {
      acc[tx.category] = (acc[tx.category] || 0) + parseFloat(tx.amount);
    }
    return acc;
  }, {});

  const pieData = Object.keys(groupedByCategory).map(cat => ({
    name: cat,
    population: groupedByCategory[cat],
    color: cat === 'Travel' ? 'orange' : cat === 'Rent' ? 'blue' : 'red',
    legendFontColor: '#333',
    legendFontSize: 12,
  }));

  // Group by month for Bar Chart
  const groupedByMonth = transactions.reduce((acc, tx) => {
    if (tx.type === 'expense') {
      const month = tx.date.slice(0, 7); // "YYYY-MM"
      acc[month] = (acc[month] || 0) + parseFloat(tx.amount);
    }
    return acc;
  }, {});

  // Ensure all 12 months are shown
  const months = [
    "2026-01","2026-02","2026-03","2026-04",
    "2026-05","2026-06","2026-07","2026-08",
    "2026-09","2026-10","2026-11","2026-12"
  ];
  const monthLabels = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const barData = {
    labels: monthLabels,
    datasets: [{ data: months.map(m => groupedByMonth[m] || 0) }],
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Expense Breakdown by Category</Text>
      <PieChart
        data={pieData}
        width={screenWidth - 20}
        height={220}
        chartConfig={chartConfig}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
      />

      <Text style={styles.title}>Monthly Expenses (Jan–Dec)</Text>
      {/* Horizontal scroll for bar chart */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <BarChart
          data={barData}
          width={monthLabels.length * 60}   // enough width for all 12 months
          height={300}
          chartConfig={chartConfig}
          verticalLabelRotation={45}
          fromZero
          showValuesOnTopOfBars
          style={styles.barChart}
        />
      </ScrollView>
    </ScrollView>
  );
}

const chartConfig = {
  backgroundGradientFrom: '#fff',
  backgroundGradientTo: '#fff',
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  decimalPlaces: 0,
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  title: { fontSize: 18, fontWeight: 'bold', marginVertical: 12 },
  barChart: { marginVertical: 16, borderRadius: 8 },
});
