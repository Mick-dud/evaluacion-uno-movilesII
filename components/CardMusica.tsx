import { Button, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function CardMusica(props: any) {
    //console.log(props.pelicula.enlaces.image);
    const [verModal, setverModal] = useState(false)

    return (
        <TouchableOpacity onPress={() => setverModal(true)} style={styles.container}>
            <Text style={styles.titulo}>{props.pelicula.titulo}</Text>
            <Image style={styles.img} source={{ uri: props.pelicula.enlaces.image }} />

            {/*---MODAL---*/}
            <Modal visible={verModal} transparent>
                <View style={styles.modal}>
                    <View style={styles.modalContainer}>
                        <Text style={{ fontSize: 20, }}>DETALLES</Text>
                        <Image style={styles.modalImg} source={{ uri: props.pelicula.enlaces.image }} />
                        <Text style={{ marginBottom: 15 }}>{props.pelicula.descripcion}</Text>
                        <Button title='Cerrar' onPress={() => setverModal(false)} color="#215E61" />
                    </View>
                </View>
            </Modal>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    modalImg: {
        height: "60%",
        width: "40%",
        resizeMode: "center"
    },
    modalContainer: {
        backgroundColor: "white",
        height: "50%",
        width: "80%",
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
    },
    modal: {
        backgroundColor: "#666666ec",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    titulo: {
        fontSize: 20,
        fontWeight: "bold"
    },
    img: {
        height: "80%",
        width: "30%",
        resizeMode: "center"
    },
    container: {
        backgroundColor: "#D2DCB6",
        height: 150,
        margin: 10,
        padding: 10,
        alignItems: "center",
        borderRadius: 20,
        shadowOffset: { width: 5, height: 9 },
        shadowOpacity: 1.25,
        shadowRadius: 3.84,
        elevation: 6,
    }
})