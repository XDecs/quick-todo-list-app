import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {Calendar} from 'react-native-calendars';
import {MaterialIcons} from '@expo/vector-icons';
import {useAuth} from '../context/AuthContext';
import {mockCalendarEvents, CalendarEvent} from '../data/mockData';

const CalendarScreen: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const {logout} = useAuth();

  const getMarkedDates = () => {
    const marked: any = {};
    
    // Mark dates with events
    mockCalendarEvents.forEach(event => {
      marked[event.date] = {
        marked: true,
        dotColor: event.completed ? '#4caf50' : '#ff9800',
        selectedColor: event.completed ? '#4caf50' : '#ff9800',
      };
    });

    // Mark selected date
    marked[selectedDate] = {
      ...marked[selectedDate],
      selected: true,
      selectedColor: '#4caf50',
    };

    return marked;
  };

  const getEventsForDate = (date: string) => {
    return mockCalendarEvents.filter(event => event.date === date);
  };

  const toggleEvent = (eventId: string) => {
    Alert.alert('Toggle Event', 'Mark this event as completed?', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'OK', onPress: () => {
        // In a real app, this would update the backend
        Alert.alert('Success', 'Event status updated!');
      }},
    ]);
  };

  const renderEventItem = ({item}: {item: CalendarEvent}) => (
    <TouchableOpacity
      style={[styles.eventItem, item.completed && styles.completedEvent]}
      onPress={() => toggleEvent(item.id)}>
      <View style={styles.eventHeader}>
        <View style={styles.eventTitleContainer}>
          <MaterialIcons
            name={item.completed ? 'check-circle' : 'radio-button-unchecked'}
            size={20}
            color={item.completed ? '#4caf50' : '#ccc'}
          />
          <Text style={[styles.eventTitle, item.completed && styles.completedText]}>
            {item.title}
          </Text>
        </View>
        <View style={[styles.statusBadge, item.completed ? styles.completedBadge : styles.pendingBadge]}>
          <Text style={styles.statusText}>
            {item.completed ? 'Done' : 'Pending'}
          </Text>
        </View>
      </View>
      
      {item.time && (
        <View style={styles.timeContainer}>
          <MaterialIcons name="access-time" size={14} color="#666" />
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View>
          <Text style={styles.headerTitle}>Calendar</Text>
          <Text style={styles.headerSubtitle}>
            {mockCalendarEvents.filter(e => !e.completed).length} pending events
          </Text>
        </View>
        <TouchableOpacity onPress={() => Alert.alert('Logout', 'Are you sure?', [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Logout', onPress: logout, style: 'destructive'},
        ])}>
          <MaterialIcons name="logout" size={24} color="#4caf50" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const selectedDateEvents = getEventsForDate(selectedDate);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={[]}
        renderItem={() => null}
        ListHeaderComponent={
          <View>
            {renderHeader()}
            
            {/* Calendar */}
            <View style={styles.calendarContainer}>
              <Calendar
                onDayPress={day => setSelectedDate(day.dateString)}
                markedDates={getMarkedDates()}
                theme={{
                  backgroundColor: '#ffffff',
                  calendarBackground: '#ffffff',
                  textSectionTitleColor: '#b6c1cd',
                  selectedDayBackgroundColor: '#4caf50',
                  selectedDayTextColor: '#ffffff',
                  todayTextColor: '#4caf50',
                  dayTextColor: '#2d4150',
                  textDisabledColor: '#d9e1e8',
                  dotColor: '#4caf50',
                  selectedDotColor: '#ffffff',
                  arrowColor: '#4caf50',
                  disabledArrowColor: '#d9e1e8',
                  monthTextColor: '#4caf50',
                  indicatorColor: '#4caf50',
                  textDayFontWeight: '300',
                  textMonthFontWeight: 'bold',
                  textDayHeaderFontWeight: '300',
                  textDayFontSize: 16,
                  textMonthFontSize: 16,
                  textDayHeaderFontSize: 13,
                }}
              />
            </View>

            {/* Selected Date Events */}
            <View style={styles.eventsSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  Events for {new Date(selectedDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Text>
              </View>

              {selectedDateEvents.length > 0 ? (
                <FlatList
                  data={selectedDateEvents}
                  renderItem={renderEventItem}
                  keyExtractor={item => item.id}
                  scrollEnabled={false}
                />
              ) : (
                <View style={styles.noEventsContainer}>
                  <MaterialIcons name="event-available" size={48} color="#ccc" />
                  <Text style={styles.noEventsText}>No events scheduled</Text>
                  <Text style={styles.noEventsSubtext}>Tap on a date with events to view details</Text>
                </View>
              )}
            </View>
          </View>
        }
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
  calendarContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  eventsSection: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  eventItem: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#ff9800',
  },
  completedEvent: {
    borderLeftColor: '#4caf50',
    opacity: 0.8,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  completedBadge: {
    backgroundColor: '#e8f5e8',
  },
  pendingBadge: {
    backgroundColor: '#fff3e0',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4caf50',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  noEventsContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noEventsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginTop: 10,
  },
  noEventsSubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 5,
    textAlign: 'center',
  },
});

export default CalendarScreen;
