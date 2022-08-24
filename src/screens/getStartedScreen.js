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
import {Actions} from 'react-native-router-flux';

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
          flex:1,
          justifyContent: 'center',
          alignItems:"center",
          justifyContent:"center",
          alignSelf:"center"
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

            <View style={styles.SectionStyle}>
              <TouchableOpacity
                style={styles.buttonStyle}
                activeOpacity={0.5}
                onPress={() => navigation.navigate("login")}>
                <Text style={styles.buttonTextStyle}>Get Started</Text>
              </TouchableOpacity>
            </View>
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
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  buttonStyle: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 35,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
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
