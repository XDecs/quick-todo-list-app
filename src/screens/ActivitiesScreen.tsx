import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import {MaterialIcons} from '@expo/vector-icons';
import {useAuth} from '../context/AuthContext';
import {mockActivities, Activity} from '../data/mockData';

const ActivitiesScreen: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const {logout} = useAuth();

  const filteredActivities = activities.filter(activity => {
    if (selectedFilter === 'pending') return !activity.completed;
    if (selectedFilter === 'completed') return activity.completed;
    return true;
  });

  const toggleActivity = (id: string) => {
    setActivities(prev =>
      prev.map(activity =>
        activity.id === id
          ? {
              ...activity,
              completed: !activity.completed,
              completedDate: !activity.completed ? new Date().toISOString().split('T')[0] : undefined,
            }
          : activity,
      ),
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#f44336';
      case 'medium':
        return '#ff9800';
      case 'low':
        return '#4caf50';
      default:
        return '#666';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Household':
        return 'home';
      case 'Shopping':
        return 'shopping-cart';
      case 'Garden':
        return 'local-florist';
      case 'Organization':
        return 'folder-open';
      default:
        return 'assignment';
    }
  };

  const renderActivityItem = ({item}: {item: Activity}) => (
    <TouchableOpacity
      style={[styles.activityItem, item.completed && styles.completedItem]}
      onPress={() => toggleActivity(item.id)}>
      <View style={styles.activityHeader}>
        <View style={styles.activityTitleContainer}>
          <MaterialIcons
            name={item.completed ? 'check-circle' : 'radio-button-unchecked'}
            size={24}
            color={item.completed ? '#4caf50' : '#ccc'}
            style={styles.checkIcon}
          />
          <Text style={[styles.activityTitle, item.completed && styles.completedText]}>
            {item.title}
          </Text>
        </View>
        <View style={[styles.priorityBadge, {backgroundColor: getPriorityColor(item.priority)}]}>
          <Text style={styles.priorityText}>{item.priority}</Text>
        </View>
      </View>

      <Text style={[styles.activityDescription, item.completed && styles.completedText]}>
        {item.description}
      </Text>

      <View style={styles.activityFooter}>
        <View style={styles.categoryContainer}>
          <MaterialIcons
            name={getCategoryIcon(item.category)}
            size={16}
            color="#666"
            style={styles.categoryIcon}
          />
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>

        <View style={styles.timeContainer}>
          <MaterialIcons name="access-time" size={16} color="#666" />
          <Text style={styles.timeText}>{item.estimatedTime} min</Text>
        </View>

        {item.dueDate && (
          <View style={styles.dateContainer}>
            <MaterialIcons name="event" size={16} color="#666" />
            <Text style={styles.dateText}>{item.dueDate}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View>
          <Text style={styles.headerTitle}>My Chores</Text>
          <Text style={styles.headerSubtitle}>
            {activities.filter(a => !a.completed).length} pending, {activities.filter(a => a.completed).length} completed
          </Text>
        </View>
        <TouchableOpacity onPress={() => Alert.alert('Logout', 'Are you sure?', [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Logout', onPress: logout, style: 'destructive'},
        ])}>
          <MaterialIcons name="logout" size={24} color="#4caf50" />
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterButton, selectedFilter === 'all' && styles.activeFilter]}
          onPress={() => setSelectedFilter('all')}>
          <Text style={[styles.filterText, selectedFilter === 'all' && styles.activeFilterText]}>
            All ({activities.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, selectedFilter === 'pending' && styles.activeFilter]}
          onPress={() => setSelectedFilter('pending')}>
          <Text style={[styles.filterText, selectedFilter === 'pending' && styles.activeFilterText]}>
            Pending ({activities.filter(a => !a.completed).length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, selectedFilter === 'completed' && styles.activeFilter]}
          onPress={() => setSelectedFilter('completed')}>
          <Text style={[styles.filterText, selectedFilter === 'completed' && styles.activeFilterText]}>
            Done ({activities.filter(a => a.completed).length})
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredActivities}
        renderItem={renderActivityItem}
        keyExtractor={item => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  listContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeFilter: {
    backgroundColor: '#4caf50',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeFilterText: {
    color: '#fff',
  },
  activityItem: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  completedItem: {
    opacity: 0.7,
    backgroundColor: '#f5f5f5',
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  activityTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkIcon: {
    marginRight: 12,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 10,
  },
  priorityText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  activityDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  activityFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    marginRight: 4,
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
});

export default ActivitiesScreen;
