import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';


export default function Screen1() {

    const [id, setId] = useState('');
    const [monto, setMonto] = useState('');
    const [categoria, setCategoria] = useState('');
    const [descripcion, setDescripcion] = useState('');

    const handleRegistrar = () => {
        if (id === '' || monto === '' || categoria === '' || descripcion === '') {
            Alert.alert("Error", "Por favor llena los 4 campos");
            return;
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Agregar Producto</Text>
            <TextInput style={styles.input} placeholder="Ingresar ID" value={id}
                onChangeText={setId} />
            <TextInput style={styles.input} placeholder="Ingresar Monto" value={monto}
                onChangeText={setMonto} />
            <TextInput style={styles.input} placeholder="Categoría" value={categoria}
                onChangeText={setCategoria} />
            <TextInput style={styles.input} placeholder="Descripción" value={descripcion}
                onChangeText={setDescripcion} />

            <Button title="Registrar" onPress={handleRegistrar} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#fff'
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 15
    }
});

