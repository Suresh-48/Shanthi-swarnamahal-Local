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

export default function GetStartedScreen({navigation}) {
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
        }}>
        <View style={styles.getMain}>
          <KeyboardAvoidingView enabled>
            <Animated.View style={{opacity: fadeAnim}}>
              <Image
                source={require('../../Images/ssmImg.png')}
                style={styles.imageStyle}
              />

              <View style={{alignItems: 'center'}}>
                <Text style={styles.welcomeNotes}>Welcome </Text>
                <Text style={styles.welcomeNotes}>To</Text>
                <Text style={styles.welcomeNotes}> Shanthi Swarna Mahal</Text>
              </View>

              <View style={styles.SectionStyle}>
                <TouchableOpacity
                  style={styles.buttonStyle}
                  activeOpacity={0.5}
                  onPress={() => navigation.navigate('login')}>
                  <Text style={styles.buttonTextStyle}>Get Started</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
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
  welcomeNotes: {
    fontFamily: 'Roboto-Medium',
    fontWeight: 'bold',
    fontSize: 30,
    color: '#0D59A9',
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingBottom: 0,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    height: 250,
  },
  buttonStyle: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTextStyle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  imageStyle: {
    height: 250,
    width: 250,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  getMain: {
    height: '100%',
    justifyContent: 'center',
  },
});
