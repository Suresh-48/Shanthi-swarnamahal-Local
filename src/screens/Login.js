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
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';

export default function Login({navigation}{navigation}) {
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flex: 1,
          justifyContent: 'center',
        }}>
        <View>
          <KeyboardAvoidingView enabled>
            <Image
              source={require('../Images/ssmSplashImage.png')}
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
            <HelperText
              type="error"
              // visible={errors.remarks}
              style={styles.errorText}>
              {/* {touched.remarks && errors.remarks} */}
            </HelperText>

            <Text style={styles.label}>Password</Text>
            <View style={styles.SectionStyle}>
              <TextInput
                style={styles.inputStyle}
                placeholder="Password"
                secureTextEntry={true}
              />
            </View>
            <HelperText
              type="error"
              // visible={errors.remarks}
              style={styles.errorText}>
              {/* {touched.remarks && errors.remarks} */}
            </HelperText>

            <View style={styles.createSectionStyle}>
              <TouchableOpacity
                style={styles.buttonStyle}
                activeOpacity={0.5}
                onPress={() => navigation.navigate('drawer_root')}>
                <Text style={styles.buttonTextStyle}>Login</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('forgot_password')}>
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
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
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
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTextStyle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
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
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 0,
    paddingBottom: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  imageStyle: {
    height: 160,
    width: 160,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
});
