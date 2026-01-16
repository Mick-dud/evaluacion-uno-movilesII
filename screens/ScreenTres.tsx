import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';


export default function Screen3  () {
    const { lista, editarRegistro, eliminarRegistro } = useContext() as any;

    const [id, setid] = useState("")
    const [registroEncontrado, setRegistroEncontrado] = useState(false);
    const [montoEdit, setMontoEdit] = useState('');
    const [categoriaEdit, setCategoriaEdit] = useState('');
    const [descripcionEdit, setDescripcionEdit] = useState('');

    const buscarParaEditar = () => {
        const item = lista.find((i: { id: string; }) => i.id === id);
        if (item) {
            setMontoEdit(item.monto);
            setCategoriaEdit(item.categoria);
            setDescripcionEdit(item.descripcion);
            setRegistroEncontrado(true);
        } else {
            Alert.alert("Error", "No existe un registro con ese ID para editar");
            setRegistroEncontrado(false);
        }
    };

    const handleEditar = () => {
        // Requisito: Mensaje indicando que se ha editado
        editarRegistro(id, { id: id, monto: montoEdit, categoria: categoriaEdit, descripcion: descripcionEdit });
        Alert.alert("Éxito", "El registro se ha editado correctamente");
        limpiarFormulario();
    };

    const Eliminar = () => {
        // Requisito: Mensaje de confirmación para eliminar
        Alert.alert(
            "Confirmar Eliminación",
            "¿Estás seguro de que deseas eliminar este registro permanentemente?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: () => {
                        eliminarRegistro(id);
                        Alert.alert("Eliminado", "Registro eliminado.");
                        limpiarFormulario();
                    }
                }
            ]
        );
    };

    const limpiarFormulario = () => {
        setid(''); setMontoEdit(''); setCategoriaEdit(''); setDescripcionEdit('');
        setRegistroEncontrado(false);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Editar / Eliminar</Text>

            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
                <TextInput
                    style={[styles.input, { flex: 1 }]}
                    placeholder="Ingresar ID a buscar"
                    value={id}
                    onChangeText={setid}
                    
                />
                <Button title="Buscar" onPress={buscarParaEditar} disabled={registroEncontrado} />
            </View>

            {registroEncontrado && (
                <View style={styles.editForm}>
                    <Text>Editando ID: {id}</Text>
                    <TextInput style={styles.input} placeholder="Monto" value={montoEdit} onChangeText={setMontoEdit}  />
                    <TextInput style={styles.input} placeholder="Categoría" value={categoriaEdit} onChangeText={setCategoriaEdit} />
                    <TextInput style={styles.input} placeholder="Descripción" value={descripcionEdit} onChangeText={setDescripcionEdit} />

                    <View style={{ marginBottom: 15 }}>
                        <Button title="Guardar Cambios (Editar)" onPress={handleEditar} color="green" />
                    </View>

                    <View style={{ borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 15 }}>
                        <Text style={{ marginBottom: 10, fontWeight: 'bold', color: 'red' }}>Zona de Peligro</Text>
                        <Button title="Eliminar Registro" onPress={Eliminar} color="red" />
                    </View>

                    <Button title="Cancelar Operación" onPress={limpiarFormulario} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flexGrow: 1,
        padding: 20, backgroundColor: '#fff' },
    header: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, marginBottom: 10 },
    editForm: { backgroundColor: '#f8f9fa', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#ddd' }
});

