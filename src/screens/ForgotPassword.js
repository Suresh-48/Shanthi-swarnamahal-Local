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
import { HelperText } from 'react-native-paper';
import {Actions} from 'react-native-router-flux';

export default function ForgotPassword() {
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
            <View style={{paddingBottom:30}}>
            <Image
              source={require('../Images/ssmLogo.png')}
              style={styles.imageStyle}
            />
            </View>
            <Text style={styles.label}>Mobile Number</Text>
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

            <Text style={styles.label}>New Password</Text>
            <View style={styles.SectionStyle}>
              <TextInput
                style={styles.inputStyle}
                placeholder="New Password"
                secureTextEntry={true}
              />
            </View>
            <HelperText
              type="error"
              // visible={errors.remarks}
              style={styles.errorText}>
              {/* {touched.remarks && errors.remarks} */}
            </HelperText>

            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.SectionStyle}>
              <TextInput
                style={styles.inputStyle}
                placeholder="Confirm Password"
                secureTextEntry={true}
              />
            </View>
            <HelperText
              type="error"
              // visible={errors.remarks}
              style={styles.errorText}>
              {/* {touched.remarks && errors.remarks} */}
            </HelperText>

            <View style={styles.SectionStyle}>
              <TouchableOpacity style={styles.buttonStyle} activeOpacity={0.5}>
                <Text style={styles.buttonTextStyle}>Reset Password</Text>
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
  inputStyle: {
    borderRadius: 35,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
  },

  imageStyle: {
    width: '25%',
    height: '25%',
    resizeMode: 'contain',
    marginLeft: '23%',
    padding: '23%',
    borderRadius:20
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
});
