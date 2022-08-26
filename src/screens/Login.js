import React, {useState, createRef} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

export default function Login({navigation}) {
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
              source={require('../images/ssmLogo.png')}
              style={styles.imageStyle}
            />
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.SectionStyle}>
              <TextInput
                style={styles.inputStyle}
                defaultCode="IN"
                placeholder="Mobile Number"
                keyboardType="numeric"
                maxLength={10}
              />
            </View>
            <Text style={styles.label}>Password</Text>
            <View style={styles.SectionStyle}>
              <TextInput
                style={styles.inputStyle}
                placeholder="Password"
                secureTextEntry={true}
              />
            </View>
            <View style={styles.SectionStyle}>
              <TouchableOpacity
                style={styles.buttonStyle}
                activeOpacity={0.5}
                onPress={() => {
                  navigation.navigate('ForgotPassword');
                }}>
                <Text style={styles.buttonTextStyle}>Login</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity>
              <Text style={styles.registerTextStyle}>Forgot Password ?</Text>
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
    paddingLeft: 15,
    color: '#0D59A9',
  },
  SectionStyle: {
    width: '100%',
    borderRadius: 10,
    padding: 15,
    paddingTop: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  buttonStyle: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 35,
    marginRight: 35,
  },
  buttonTextStyle: {
    color: '#ffffff',
    paddingVertical: 10,
    fontSize: 16,
  },
  inputStyle: {
    borderRadius: 10,
    borderWidth: 1,
    width: '100%',
    margin: '1%',
    height: 40,
    padding: 10,
  },
  registerTextStyle: {
    color: '#0D59A9',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 14,
    alignSelf: 'center',
    padding: 10,
  },

  imageStyle: {
    width: '30%',
    height: '30%',
    resizeMode: 'contain',
    marginLeft: '33%',
  },
});
