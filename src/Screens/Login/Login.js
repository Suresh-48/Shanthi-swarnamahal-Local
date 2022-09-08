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
import {Formik} from 'formik';
import * as yup from 'yup';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api.js';

export default function Login({navigation}) {
  const loginSchema = yup.object().shape({
    phone: yup.string().required('Phone Number Is Required'),
    password: yup.string().required('Password Is Required'),
  });

  const loginSubmit = values => {
    Api.post('api/v1/user/login', {
      phone: values.phone,
      password: values.password,
    })
      .then(async response => {
        const data = response?.data;

        if (data.status == 'Created') {
          const userId = ['userId', data?.user?.id];
          const name = ['name', data?.user?.name];
          const email = ['email', data?.user?.email];
          const phone = ['phone', data?.user?.phone];
          const role = ['role', data?.user?.role];

          // await AsyncStorage.multiSet([userId, name, email, phone, role]);
          navigation.navigate('drawer_root');
        }
      })
      .catch(error => {
        if (error.response && error.response.status >= 400) {
          let errorMessage;
          const errorRequest = error.response.request;
          if (errorRequest && errorRequest.response) {
            errorMessage = JSON.parse(errorRequest.response).message;
          }
          alert(error.response.data.message);
        }
      });
  };
  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollStyle}>
        <Formik
          initialValues={{
            phone: '',
            password: '',
          }}
          validationSchema={loginSchema}
          onSubmit={values => loginSubmit(values)}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            isValid,
            touched,
          }) => (
            <View>
              <KeyboardAvoidingView enabled>
                <View style={styles.cardView}>
                  <Image
                    source={require('../../Images/ssmSplashImage.png')}
                    style={styles.imageStyle}
                  />
                </View>
                <Text style={styles.label}>Phone Number</Text>
                <View style={styles.SectionStyle}>
                  <TextInput
                    style={styles.inputStyle}
                    name="phone"
                    value={values.phone}
                    defaultCode="IN"
                    placeholder="Phone Number"
                    keyboardType="numeric"
                    maxLength={10}
                    onChangeText={handleChange('phone')}
                    onBlur={handleBlur('phone')}
                  />
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.phone}>
                    {touched.phone && errors.phone}
                  </Text>
                </View>
                <Text style={styles.label}>Password</Text>
                <View style={styles.SectionStyle}>
                  <TextInput
                    style={styles.inputStyle}
                    name="password"
                    value={values.password}
                    placeholder="Password"
                    secureTextEntry={true}
                    onChangeText={handleChange('password')}
                    onBlur={handleBlur('password')}
                  />
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.password}>
                    {touched.password && errors.password}
                  </Text>
                </View>
                <View style={styles.SectionStyle}>
                  <TouchableOpacity
                    style={styles.buttonStyle}
                    activeOpacity={0.5}
                    onPress={handleSubmit}>
                    <Text style={styles.buttonTextStyle}>Login</Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  onPress={() => navigation.navigate('forgot_password')}>
                  <Text style={styles.registerTextStyle}>
                    Forgot Password ?
                  </Text>
                </TouchableOpacity>
              </KeyboardAvoidingView>
            </View>
          )}
        </Formik>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    backgroundColor:"white"
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  cardView: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  scrollStyle: {
    flex: 1,
    justifyContent: 'center',
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  buttonStyle: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:10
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
    width: 300,
    height: 300,
    resizeMode: 'contain',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  errorText: {
    fontSize: 10,
    color: 'red',
  },
});
