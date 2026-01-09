import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Header, Card, Button } from '../components';
import { Colors, Typography } from '../constants';

/**
 * ListScreen - Layar dengan FlatList
 * Menunjukkan cara menampilkan list data dan interaksi
 */
export default function ListScreen({ onNavigate, onMenuPress }) {
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Belajar React Native', completed: false, priority: 'high' },
    { id: '2', title: 'Membuat Komponen Button', completed: true, priority: 'medium' },
    { id: '3', title: 'Styling dengan StyleSheet', completed: true, priority: 'high' },
    { id: '4', title: 'Menggunakan FlatList', completed: false, priority: 'medium' },
    { id: '5', title: 'State Management', completed: false, priority: 'low' },
  ]);

  const [filter, setFilter] = useState('all'); // all, completed, pending

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    Alert.alert(
      'Hapus Task',
      'Apakah Anda yakin ingin menghapus task ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => setTasks(tasks.filter(task => task.id !== id))
        }
      ]
    );
  };

  const addSampleTask = () => {
    const newTask = {
      id: Date.now().toString(),
      title: `Task Baru #${tasks.length + 1}`,
      completed: false,
      priority: 'medium',
    };
    setTasks([...tasks, newTask]);
    Alert.alert('Berhasil', 'Task baru ditambahkan!');
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
    Alert.alert('Berhasil', 'Task yang selesai telah dihapus!');
  };

  // Filter tasks
  const getFilteredTasks = () => {
    if (filter === 'completed') {
      return tasks.filter(task => task.completed);
    } else if (filter === 'pending') {
      return tasks.filter(task => !task.completed);
    }
    return tasks;
  };

  const filteredTasks = getFilteredTasks();

  // Statistik
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  const renderTask = ({ item }) => (
    <TaskItem
      task={item}
      onToggle={() => toggleTask(item.id)}
      onDelete={() => deleteTask(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <Header title="Task List" onMenuPress={onMenuPress} />
      
      <View style={styles.content}>
        {/* Statistik */}
        <Card>
          <View style={styles.statsContainer}>
            <StatBox label="Total" value={totalTasks} color={Colors.primary} />
            <StatBox label="Selesai" value={completedTasks} color={Colors.success} />
            <StatBox label="Pending" value={pendingTasks} color={Colors.warning} />
          </View>
        </Card>

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          <FilterButton
            title="Semua"
            active={filter === 'all'}
            onPress={() => setFilter('all')}
          />
          <FilterButton
            title="Selesai"
            active={filter === 'completed'}
            onPress={() => setFilter('completed')}
          />
          <FilterButton
            title="Pending"
            active={filter === 'pending'}
            onPress={() => setFilter('pending')}
          />
        </View>

        {/* Task List */}
        <View style={styles.listContainer}>
          {filteredTasks.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>📝</Text>
              <Text style={styles.emptyMessage}>
                {filter === 'all' ? 'Belum ada task' : `Tidak ada task ${filter}`}
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredTasks}
              renderItem={renderTask}
              keyExtractor={item => item.id}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionContainer}>
          <Button title="+ Tambah Task" onPress={addSampleTask} variant="primary" />
          {completedTasks > 0 && (
            <Button title="Hapus Selesai" onPress={clearCompleted} variant="danger" />
          )}
          <Button title="← Kembali" onPress={() => onNavigate('Home')} variant="secondary" />
        </View>
      </View>
    </View>
  );
}

// Komponen Task Item
function TaskItem({ task, onToggle, onDelete }) {
  const priorityColor = {
    high: '#e74c3c',
    medium: '#f39c12',
    low: '#95a5a6',
  };

  return (
    <TouchableOpacity 
      style={[styles.taskItem, task.completed && styles.taskCompleted]}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={styles.taskLeft}>
        <View style={[styles.checkbox, task.completed && styles.checkboxChecked]}>
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <View style={styles.taskContent}>
          <Text style={[styles.taskTitle, task.completed && styles.taskTitleCompleted]}>
            {task.title}
          </Text>
          <View style={styles.priorityBadge}>
            <View style={[styles.priorityDot, { backgroundColor: priorityColor[task.priority] }]} />
            <Text style={styles.priorityText}>{task.priority}</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

// Komponen Stat Box
function StatBox({ label, value, color }) {
  return (
    <View style={styles.statBox}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

// Komponen Filter Button
function FilterButton({ title, active, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.filterButton, active && styles.filterButtonActive]}
      onPress={onPress}
    >
      <Text style={[styles.filterButtonText, active && styles.filterButtonTextActive]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: Typography.weights.bold,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: Typography.sizes.small,
    color: Colors.textSecondary,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 10,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterButtonText: {
    fontSize: Typography.sizes.small,
    color: Colors.text,
    fontWeight: Typography.weights.semibold,
  },
  filterButtonTextActive: {
    color: Colors.white,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  taskItem: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 15,
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  taskCompleted: {
    backgroundColor: '#f8f9fa',
  },
  taskLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.primary,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: Typography.sizes.small,
    color: Colors.text,
    marginBottom: 4,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  priorityText: {
    fontSize: 11,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
  },
  deleteButton: {
    padding: 8,
  },
  deleteText: {
    fontSize: 20,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyMessage: {
    fontSize: Typography.sizes.medium,
    color: Colors.textSecondary,
  },
  actionContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 10,
  },
});
