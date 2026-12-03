import React from 'react';import {Stack} from 'expo-router';import {StatusBar} from 'expo-status-bar';import {StoreProvider} from '../src/context/Store';
export default function Root(){return <StoreProvider><StatusBar style="dark"/><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:'#fff'},animation:'slide_from_right'}}/></StoreProvider>}
