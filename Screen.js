import React from 'react';
import { View, Text, Button, StyleSheet, Image } from 'react-native';

export default function Screens({ route, navigation }) {
  const { studentData } = route.params;

  return (
    <View style={styles.container}>
      <Image
        source={require('./images/logo.png')}
        style={styles.logo}
      />

      <Text style={styles.success}>Student Added Successfully!</Text>
      <Text style={styles.details}>Student ID: {studentData.student_id}</Text>
      <Text style={styles.details}>Full Name: {studentData.full_name}</Text>
      <Text style={styles.details}>Course: {studentData.course}</Text>
      <Text style={styles.details}>Year Level: {studentData.year_level}</Text>
      <Text style={styles.details}>Date Added: {studentData.date_added}</Text>

      <View style={styles.button}>
        <Button title="Go Back" onPress={() => navigation.goBack()} color="#139aefff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  success: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#20a4bfff',
    marginBottom: 15,
    alignSelf: 'center',
    paddingBottom: 20,
  },
  details: {
    fontSize: 20,
    marginBottom: 5,
    color: '#333',
  },
      logo: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginBottom: 20,
  },
  button: {
    marginTop: 20,
    width: 300,
    alignSelf: 'center',
    borderRadius: 20,
    height: 50,
  
  },
});