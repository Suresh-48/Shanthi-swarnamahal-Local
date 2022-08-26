import React, {useRef, useEffect} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
  Animated,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

export default function getStartedScreen({navigation}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    setTimeout(function () {
      splash_text();
    }, 1000);
  }, []);

  const splash_text = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flex: 1,
          justifyContent: 'center',
          alignContent: 'center',
        }}>
        <View>
          <KeyboardAvoidingView enabled>
            <Image
              source={require('../Images/ssmLogo.png')}
              style={styles.imageStyle}
            />

            <Animated.View style={{opacity: fadeAnim}}>
              <Text style={styles.label}>Welcome To Shanthi Swarna Mahal.</Text>
            </Animated.View>

            <TouchableOpacity
              style={styles.buttonStyle}
              activeOpacity={0.5}
              onPress={() => {
                navigation.navigate('Login');
              }}>
              <Text style={styles.buttonTextStyle}>Get Started</Text>
            </TouchableOpacity>
          </KeyboardAvoidingView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 15,
    paddingLeft: 25,
    color: '#0D59A9',
    textAlign: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  buttonStyle: {
    backgroundColor: '#0D59A9',
    width: '30%',
    height: 50,
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 5,
    marginLeft: 135,
  },
  buttonTextStyle: {
    color: '#ffffff',
    paddingVertical: 10,
    fontSize: 16,
  },

  imageStyle: {
    width: '35%',
    height: '35%',
    resizeMode: 'contain',
    marginLeft: '30%',
  },
});
