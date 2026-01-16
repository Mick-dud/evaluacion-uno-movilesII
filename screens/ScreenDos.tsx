import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList, Alert } from 'react-native';
import { DatosContext, Registro } from '../context/DatosContext';
import Informacion from '../components/Informacion'; // Importamos el componente

export default function Screen2(){
    const { lista } = useContext(DatosContext);
    const [buscarId, setBuscarId] = useState('');
    const [resultadoBusqueda, setResultadoBusqueda] = useState<Registro | null>(null);

    const buscar = () => {
        const encontrado = lista.find((item: { id: string; }) => item.id === buscarId);
        if (encontrado) {
            setResultadoBusqueda(encontrado);
        } else {
            setResultadoBusqueda(null);
            Alert.alert("Aviso", "ID no encontrado en la lista");
        }
    };

    return (
        <View >
            
            <Text >Buscar</Text>
            <View >
                <TextInput
                    
                    placeholder="ID a leer"
                    value={buscarId}
                    onChangeText={setBuscarId}
                />
                <Button title="Leer" onPress={buscar} />
            </View>

            {resultadoBusqueda && (
                <View >
                    <Text style={{ fontWeight: 'bold' }}>Resultado:</Text>
                    <Text>ID: {resultadoBusqueda.id} - Monto: ${resultadoBusqueda.monto}</Text>
                </View>
            )}

            
            <Text>Lista General</Text>
            <FlatList
                data={lista}
                keyExtractor={(item) => item.id}
                
                renderItem={({ item }) => <Informacion item={item} />}
                ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>No hay registros aún</Text>}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    
    
});

