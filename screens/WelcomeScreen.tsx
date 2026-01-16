import { Button, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

export default function WelcomeScreen({ navigation }: any) {

  return (
    <View style={styles.container}>
      <Text>WelcomeScreen</Text>
      <Image source={{ uri: '/img/fondo_montania.jpg' }}
        style={{width: 150, height: 150, marginBottom: 30}}/>
      <Button title='Ingresar' onPress={() => navigation.navigate("ScreenUno")} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  
})