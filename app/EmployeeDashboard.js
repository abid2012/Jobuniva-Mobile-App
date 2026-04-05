import { View, Text, StyleSheet, TouchableOpacity, Pressable, Alert } from 'react-native';
import { Link } from 'expo-router';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';

export default function EmployeeDashboard() {
  return (
    <View style={styles.container}>
      {/* Welcome Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.name}>JUBA (Jobuniva Bangladesh)</Text>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <MaterialIcons name="work" size={24} color="#34a65e" />
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Active Jobs</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialIcons name="done-all" size={24} color="#34a65e" />
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
       
          <TouchableOpacity onPress={()=>{
            Alert.alert("Jobuniva","Feature coming soon");
          }} style={styles.actionCard}>
            <View style={styles.actionIcon}>
              <FontAwesome name="user" size={20} color="#fff" />
            </View>
            <Text style={styles.actionText}>My Profile</Text>
          </TouchableOpacity>

   
        <TouchableOpacity onPress={()=>{
          Alert.alert("Jobuniva","Feature coming soon");
        }} style={styles.actionCard}>
          <View style={[styles.actionIcon, { backgroundColor: '#ff9f43' }]}>
            <MaterialIcons name="schedule" size={20} color="#fff" />
          </View>
          <Text style={styles.actionText}>My Schedule</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={()=>{
          Alert.alert("Jobuniva","Feature coming soon");
        }} style={styles.actionCard}>
          <View style={[styles.actionIcon, { backgroundColor: '#ee5253' }]}>
            <MaterialIcons name="payment" size={20} color="#fff" />
          </View>
          <Text style={styles.actionText}>Payments</Text>
        </TouchableOpacity>


          <TouchableOpacity onPress={()=>{
            Alert.alert("Jobuniva","Feature coming soon");
          }} style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: '#5f27cd' }]}>
              <MaterialIcons name="analytics" size={20} color="#fff" />
            </View>
            <Text style={styles.actionText}>Work Stats</Text>
          </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    marginBottom: 30,
  },
  greeting: {
    fontSize: 18,
    color: '#666',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#34a65e',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width: '48%',
    alignItems: 'center',
    elevation: 2,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 5,
    color: '#333',
  },
  statLabel: {
    color: '#666',
  },
  actionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#34a65e',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    fontWeight: '600',
    color: '#333',
  },
});