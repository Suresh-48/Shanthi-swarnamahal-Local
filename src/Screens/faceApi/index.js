import React from 'react';
import { View, Text, TouchableHighlight, StyleSheet } from 'react-native';
import Registration from './Registration';
import { createStackNavigator } from 'react-navigation-stack';
import { createAppContainer } from 'react-navigation';
import Verification from './Verification.js';
import FingerPrint from "./FingerPrint.js";


const HomeScreen = ({ navigation }) => {
  return (
    <View style={{ flex: 1, alignItems: "center" }}>
      <Text style={{ fontSize: 30, color: "#000", marginBottom: 50, marginTop: 100 }}>Register Face ID</Text>
      <TouchableHighlight style={[styles.buttonContainer, styles.button]} 
      onPress={() => navigation.navigate('Registration')}>
        <Text style={styles.buttonText}>Registration</Text>
      </TouchableHighlight>
      <TouchableHighlight style={[styles.buttonContainer, styles.button]} 
      onPress={() => navigation.navigate('Verification')}>
        <Text style={styles.buttonText}>Verification</Text>
      </TouchableHighlight>
      <TouchableHighlight style={[styles.buttonContainer, styles.button]} 
      onPress={() => navigation.navigate('FingerPrint')}>
        <Text style={styles.buttonText}>FingerPrint</Text>
      </TouchableHighlight>
    </View>
  );
};

const MainNavigator = createStackNavigator(
  {
    Home: { screen: HomeScreen },
    Registration: { screen: Registration },
    Verification: { screen: Verification },
    FingerPrint: {screen: FingerPrint}
  },
  {
    initialRouteName: 'Home',
  }
);

const AppContainer = createAppContainer(MainNavigator);

export default function FaceApp() {
  return <AppContainer />;
}

const styles = StyleSheet.create({
  buttonContainer: {
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    width: "50%",
    borderRadius: 10,
    marginTop: 20,
    marginLeft: 5,
  },
  button: {
    backgroundColor: "#337ab7",
    width: 350,
    marginTop: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
