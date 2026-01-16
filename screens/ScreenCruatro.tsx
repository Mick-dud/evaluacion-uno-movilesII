import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, ActivityIndicator, Switch } from 'react-native';
import CardMusica from '../components/CardMusica';

export default function ScreenCuatro() {
    let URL = "https://jritsqmet.github.io/web-api/video_juegos.json"
    const [musica, setmusica] = useState([])

    const [horizontal, sethorizontal] = useState(false)

    useEffect(() => {
        leer();
    }, [])

    async function leer() {
        const resp = await fetch(URL);
        const json = await resp.json();
        setmusica(json.misica);
    }

    return (
        <View>
            <Text style={styles.titulo}>Musica</Text>
            <Switch value={horizontal} onValueChange={(valor) => sethorizontal(valor)} />
            <FlatList
                data={musica}
                renderItem={({ item }: any) => <CardMusica musica={item} />}
                horizontal={horizontal}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    titulo: {
        fontSize: 30,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 10,
    }
})

