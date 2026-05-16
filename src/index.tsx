import React from 'react'
import { Text } from 'react-native';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from "./Screens/Home";
import Details from './Screens/Details';

export type RootStackParamList = {
  Home: undefined;      // No params
  Details: undefined;   // No params
  Profile: { id: string }; // Example with params
};

const RootStack = createNativeStackNavigator({
    initialRouteName: 'Home',
    screenOptions: {
        headerStyle: { backgroundColor: 'tomato' },
    },
    screens: {
        Home: {
            screen: Home,
            options: {
                title: 'Home',
            },
        },
        Details: {
            screen: Details,
            options: {
                title: 'Detail',
            },
        }
    }
});

const Navigation = createStaticNavigation(RootStack);

function AppRoot() {
    return (
        <Navigation />
    )
}

export default AppRoot