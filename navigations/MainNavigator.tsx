import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import ScreenCuatro from '../screens/ScreenCruatro';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Agregar" component={Screen} options={{ tabBarIcon: ({ color }) => <Text style={{ color }}>➕</Text> }} />
            <Tab.Screen name="Listar" component={Screen} options={{ tabBarIcon: ({ color }) => <Text style={{ color }}>📋</Text> }} />
            <Tab.Screen name="Editar/Elim" component={Screen3} options={{ tabBarIcon: ({ color }) => <Text style={{ color }}>✏️</Text> }} />
            <Tab.Screen name="API Musica" component={ScreenCuatro} options={{ tabBarIcon: ({ color }) => <Text style={{ color }}>🎵</Text> }} />
        </Tab.Navigator>
    );
};

function MyStack() {
    return (
        <Stack.Navigator initialRouteName="Welcome">
            <Stack.Screen
                name="Welcome"
                component={WelcomeScreen}
                options={{ headerShown: false }} // Ocultar cabecera en bienvenida
            />
            <Stack.Screen
                name="MainTabs"
                component={BottomTabNavigator}
                options={{ headerShown: false }} // Ocultar cabecera del stack, usaremos las de los tabs
            />
        </Stack.Navigator>
    )

}

export default function MainNavigator() {
    return (
        <NavigationContainer>
            <MyStack />
        </NavigationContainer>
    )
}