import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Image } from 'react-native';

export default function ConfirmationScreen({ navigation }) {
    const [form, setForm] = useState({
        title: '',
        author: '',
        isbn: '',
        published_date: '',
        genre: '',
    });

    const handleChange = (field, value) => {
        setForm({ ...form, [field]: value });
    };

    const handleSubmit = () => {
        navigation.navigate('Confirmation', { studentData: form });
    };

    return (
        <ScrollView style={styles.container}>

            <Image
                source={require('./images/logo.png')}
                style={styles.logo}
            />

            <Text style={styles.header}>Please Add a Student Record</Text>

            <Text style={styles.label}>Student ID</Text>
            <TextInput
                style={styles.input}
                placeholder="Student ID"
                onChangeText={(val) => handleChange('student_id', val)}
            />

            <Text style={styles.label}>Full Name</Text>
            <TextInput
                style={styles.input}
                placeholder="Full Name"
                onChangeText={(val) => handleChange('full_name', val)}
            />

            <Text style={styles.label}>Course</Text>
            <TextInput
                style={styles.input}
                placeholder="Course"
                onChangeText={(val) => handleChange('course', val)}
            />

            <Text style={styles.label}>Year Level</Text>
            <TextInput
                style={styles.input}
                placeholder="Year Level"
                onChangeText={(val) => handleChange('year_level', val)}
            />

            <Text style={styles.label}>Date Added</Text>
            <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                onChangeText={(val) => handleChange('date_added', val)}
            />


            <View style={styles.button}>
                <Button title="Submit" onPress={handleSubmit} color="#139aefff" />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 50,
        backgroundColor: '#fff',
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#20a4bfff',
    },
    label: {
        fontWeight: 'bold',
        marginTop: 10,
        alignItems: 'center',
        color: '#555',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginTop: 5,
        borderRadius: 20,
    },
    
    button: {
        marginTop: 20,
        width: 200,
        borderRadius: 20,
        alignSelf: 'center',
    },
    logo: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginBottom: 20,
  },
});
