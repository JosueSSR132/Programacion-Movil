import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de tareas</Text>
      <View style={styles.addSection}>
        <Text style={styles.addText}>Añadir</Text>
        <View style={styles.buttonsRow}>
          <Button 
            title="-" 
            onPress={() => {}} 
          />
          <Button 
          title="+" 
          onPress={() => {}} 
          />
        </View>
      </View>
      <View>
        <Text style={styles.task}>Tarea 1</Text>
        <Text style={styles.task}>Tarea 2</Text>
        <Text style={styles.task}>Tarea 3</Text>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  addSection: {
    marginBottom: 40,
    alignItems: 'center',
  },
  addText: {
    fontSize: 20,
    marginBottom: 10,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  task: {
    fontSize: 18,
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#f2f2f2',
  },
});
