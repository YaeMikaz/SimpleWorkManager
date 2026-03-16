import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

// Define the type for activities
interface Activity {
  id: string;
  name: string;
  time: string;
}

export default function App() {
  const [jobName, setJobName] = useState('');
  const [hour, setHour] = useState('');
  const [minute, setMinute] = useState('');
  const [activities, setActivities] = useState<Activity[]>([]);

  const addActivity = () => {
    if (!jobName || !hour || !minute) {
      Alert.alert('Missing Information', 'Please enter all fields before adding the work.');
      return;
    }

    if (!/^\d+$/.test(hour) || !/^\d+$/.test(minute)) {
      Alert.alert('Invalid Input', 'Hour and Minute must be numeric values.');
      return;
    }

    const hourValue = parseInt(hour, 10);
    const minuteValue = parseInt(minute, 10);

    if (isNaN(hourValue) || isNaN(minuteValue) || hourValue < 0 || hourValue > 23 || minuteValue < 0 || minuteValue > 59) {
      Alert.alert('Invalid Time', 'Please enter a valid hour (0-23) and minute (0-59).');
      return;
    }

    if (activities.some((activity) => activity.name === jobName)) {
      Alert.alert('Duplicate Activity', 'An activity with this name already exists.');
      return;
    }

    const newActivity: Activity = {
      id: Date.now().toString(),
      name: jobName,
      time: `${hour.padStart(2, '0')}:${minute.padStart(2, '0')}`,
    };

    setActivities((prevActivities) => [...prevActivities, newActivity]);
    setJobName('');
    setHour('');
    setMinute('');

    Alert.alert('Work Added', `The work "${jobName}" has been added successfully!`);
  };

  const deleteActivity = (id: string) => {
    setActivities((prevActivities) => prevActivities.filter((activity) => activity.id !== id));
  };

  const editActivity = (id: string) => {
    const activityToEdit = activities.find((activity) => activity.id === id);
    if (activityToEdit) {
      setJobName(activityToEdit.name);
      const [editHour, editMinute] = activityToEdit.time.split(':');
      setHour(editHour);
      setMinute(editMinute);
      deleteActivity(id);

      Alert.alert('Edit Mode', `You are now editing the work "${activityToEdit.name}". Make your changes and click "Add Work" to save.`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Work Manager</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter the work here!"
        value={jobName}
        onChangeText={setJobName}
      />

      <View style={styles.timeInputContainer}>
        <Text style={styles.timeInputLabel}>Hour:</Text>
        <TextInput
          style={styles.timeInput}
          placeholder="HH"
          keyboardType="numeric"
          value={hour}
          onChangeText={setHour}
        />
        <Text style={styles.timeInputLabel}>Minute:</Text>
        <TextInput
          style={styles.timeInput}
          placeholder="MM"
          keyboardType="numeric"
          value={minute}
          onChangeText={setMinute}
        />
      </View>

      <TouchableOpacity style={styles.addButton} onPress={addActivity}>
        <Text style={styles.addButtonText}>Add Work</Text>
      </TouchableOpacity>

      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No activities added yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.activityItem}>
            <Text style={styles.activityText}>{item.name} - {item.time}</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity onPress={() => editActivity(item.id)}>
                <View style={styles.editButtonContainer}>
                  <Text style={styles.editButton}>🛠️</Text>
                  <Text style={styles.editButton}>Edit</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteActivity(item.id)}>
                <View style={styles.deleteButtonContainer}>
                  <Text style={styles.deleteButton}>🗑️</Text>
                  <Text style={styles.deleteButton}>Delete</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0000009f',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 20,
    marginBottom: 10,
    borderRadius: 5,
    fontSize: 30,
    backgroundColor: '#fff',
    color: '#000',
  },
  timeInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  timeInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    padding: 20,
    marginHorizontal: 5,
    borderRadius: 5,
    fontSize: 20,
    color: '#000',
    textAlign: 'center',
  },
  timeInputLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  addButton: {
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
    width: 100,
    height: 50,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
    width: 200,
    textAlign: 'center',
  },
  activityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  activityText: {
    fontSize: 20,
    flex: 1,
    color: '#fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 110,
  },
  editButton: {
    color: '#007BFF',
    marginRight: 10,
    marginLeft: 10,
    fontSize: 16,
  },
  editButtonContainer: {
    borderWidth: 1,
    borderColor: '#007BFF',
    padding: 5,
    borderRadius: 5,
    backgroundColor: '#fff',
    alignItems: 'center', // Center vertically
    flexDirection: 'column', // Align emoji and text vertically
    justifyContent: 'center', // Center horizontally
  },
  deleteButton: {
    color: '#FF0000',
    fontSize: 16,
  },
  deleteButtonContainer: {
    borderWidth: 1,
    borderColor: '#FF0000',
    padding: 5,
    borderRadius: 5,
    backgroundColor: '#fff',
    alignItems: 'center', // Center vertically
    flexDirection: 'column', // Align emoji and text vertically
    justifyContent: 'center', // Center horizontally
  },
  emptyText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
  },
});
