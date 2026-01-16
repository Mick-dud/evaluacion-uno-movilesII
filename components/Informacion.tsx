// components/Informacion.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Registro } from '../context/DatosContext';

// Definimos que este componente recibe una "prop" llamada "item" que es de tipo Registro
interface Props {
    item: Registro;
}

export default function Informacion: <Props> = ({ item }) => {

    const mostrarDetalle = () => {
        // Requisito: Al presionar desplegar una alerta con más información
        Alert.alert("Detalles del Registro", `Categoría: ${item.categoria}\nDescripción: ${item.descripcion}`);
    };

    return (
        // Requisito: Mostrar únicamente un campo a elección (ej: ID y Monto)
        <TouchableOpacity style={styles.itemContainer} onPress={mostrarDetalle}>
            <Text style={styles.titulo}>ID: {item.id}</Text>
            <Text>Monto: ${item.monto}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    itemContainer: {
        backgroundColor: '#e9ecef',
        padding: 15,
        marginVertical: 5,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ced4da'
    },
    titulo: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 }
});

export default Informacion;