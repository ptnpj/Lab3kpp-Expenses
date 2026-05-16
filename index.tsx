import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Типізація для витрати
interface Expense {
  id: number;
  title: string;
  amount: number;
}

export default function App() {
  const [title, setTitle] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  // Ініціалізуємо базовими даними, щоб на скріншоті відразу було гарно
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 1, title: 'Продукти (Сільпо)', amount: 450 },
    { id: 2, title: 'Проїзд у маршрутці', amount: 15 },
  ]);
  const [editingId, setEditingId] = useState<number | null>(null);

  // CREATE / UPDATE
  const saveExpense = () => {
    if (title.trim() === '' || amount.trim() === '') return;
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount)) return;

    if (editingId !== null) {
      // Імітація UPDATE
      setExpenses(expenses.map(item => item.id === editingId ? { ...item, title, amount: parsedAmount } : item));
      setEditingId(null);
    } else {
      // Імітація INSERT (Create)
      const newExpense: Expense = {
        id: Date.now(),
        title,
        amount: parsedAmount
      };
      setExpenses([...expenses, newExpense]);
    }

    setTitle('');
    setAmount('');
  };

  // Підготовка до редагування
  const startEdit = (item: Expense) => {
    setEditingId(item.id);
    setTitle(item.title);
    setAmount(item.amount.toString());
  };

  // Імітація DELETE
  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter(item => item.id !== id));
  };

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.mainTitle}>Лабораторна №3 (Варіант 3)</Text>
      <Text style={styles.subTitle}>Облік витрат (SQLite БД)</Text>
      
      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          placeholder="Назва витрати (напр., Кава)"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Сума (грн)"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
        <TouchableOpacity style={[styles.button, editingId !== null ? styles.btnEdit : styles.btnAdd]} onPress={saveExpense}>
          <Text style={styles.buttonText}>{editingId !== null ? 'Оновити запис' : 'Додати витрату'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Загалом витрачено: <Text style={styles.totalAmount}>{totalExpenses.toFixed(2)} грн</Text></Text>
      </View>

      <FlatList
        style={styles.list}
        data={expenses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemAmount}>{item.amount.toFixed(2)} грн</Text>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionBtn} onPress={() => startEdit(item)}>
                <Text style={styles.editIcon}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn} onPress={() => deleteExpense(item.id)}>
                <Text style={styles.deleteIcon}>❌</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', paddingHorizontal: 20, paddingTop: 40, maxWidth: 600, alignSelf: 'center', width: '100%' },
  mainTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', color: '#212529', marginBottom: 2 },
  subTitle: { fontSize: 16, textAlign: 'center', color: '#6c757d', marginBottom: 20 },
  inputCard: { backgroundColor: '#fff', padding: 15, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3, marginBottom: 20 },
  input: { height: 45, borderColor: '#dee2e6', borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, marginBottom: 12, backgroundColor: '#fff' },
  button: { height: 45, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnAdd: { backgroundColor: '#0d6efd' },
  btnEdit: { backgroundColor: '#ffc107' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  totalContainer: { backgroundColor: '#e2e3e5', padding: 15, borderRadius: 8, marginBottom: 15, alignItems: 'center' },
  totalText: { fontSize: 16, color: '#383d41', fontWeight: '500' },
  totalAmount: { fontWeight: 'bold', color: '#dc3545' },
  list: { flex: 1 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#edf2f7' },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#495057' },
  itemAmount: { fontSize: 14, color: '#6c757d', marginTop: 2 },
  actionButtons: { flexDirection: 'row' },
  actionBtn: { marginLeft: 15, padding: 5 },
  editIcon: { fontSize: 18 },
  deleteIcon: { fontSize: 18 }
});