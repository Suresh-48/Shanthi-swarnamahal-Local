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
import {HelperText} from 'react-native-paper';
import Api from '../../Api';
import {Formik, Form} from 'formik';
import * as yup from 'yup';

export default function ForgotPassword({navigation}) {
  const errorHandlingSchema = yup.object().shape({
    phoneNumber: yup
      .number()
      .typeError('Enter Valid Number')
      .required('Phone number is required'),
    newPassword: yup
      .string()
      .matches(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&])',
        'Password Should contain Uppercase, Lowercase, Numbers and Special Characters',
      )
      .min(8, 'Password Required Minimum 8 characters')
      .required('Password Is Required'),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('newPassword'), null], 'Passwords must match')
      .matches(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&])',
        'Confirm Password Should contain Uppercase, Lowercase, Numbers and Special Characters',
      )
      .required('Confirm Password Is Required'),
  });

  const submit = values => {
    console.log('values', values);
  };

  return (
    <View style={styles.mainBody}>
      <Formik
        initialValues={{
          phoneNumber: '',
          newPassword: '',
          confirmPassword: '',
        }}
        validationSchema={errorHandlingSchema}
        onSubmit={values => {
          submit(values);
        }}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          isValid,
          setFieldValue,
          touched,
        }) => (
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollStyle}>
            <View>
              <KeyboardAvoidingView enabled>
                <Image
                  source={require('../../Images/ssmSplashImage.png')}
                  style={styles.imageStyle}
                />
                <Text style={styles.label}>Phone Number</Text>
                <View style={styles.SectionStyle}>
                  <TextInput
                    style={styles.inputStyle}
                    defaultCode="IN"
                    placeholder="Phone Number"
                    onChangeText={handleChange('phoneNumber')}
                    onBlur={handleBlur('phoneNumber')}
                    name="phoneNumber"
                    keyboardType="numeric"
                    maxLength={10}
                  />
                </View>
                <HelperText
                  type="error"
                  visible={errors.phoneNumber}
                  style={styles.errorText}>
                  {touched.phoneNumber && errors.phoneNumber}
                </HelperText>

                <Text style={styles.label}>New Password</Text>
                <View style={styles.SectionStyle}>
                  <TextInput
                    style={styles.inputStyle}
                    placeholder="New Password"
                    secureTextEntry={true}
                    onChangeText={handleChange('newPassword')}
                    onBlur={handleBlur('newPassword')}
                    name="newPassword"
                  />
                </View>
                <HelperText
                  type="error"
                  visible={errors.newPassword}
                  style={styles.errorText}>
                  {touched.newPassword && errors.newPassword}
                </HelperText>

                <Text style={styles.label}>Confirm Password</Text>
                <View style={styles.SectionStyle}>
                  <TextInput
                    style={styles.inputStyle}
                    placeholder="Confirm Password"
                    secureTextEntry={true}
                    onChangeText={handleChange('confirmPassword')}
                    onBlur={handleBlur('confirmPassword')}
                    name="confirmPassword"
                  />
                </View>
                <HelperText
                  type="error"
                  visible={errors.confirmPassword}
                  style={styles.errorText}>
                  {touched.confirmPassword && errors.confirmPassword}
                </HelperText>

                <View style={styles.SectionStyle}>
                  <TouchableOpacity
                    style={styles.buttonStyle}
                    activeOpacity={0.5}
                    onPress={handleSubmit}>
                    <Text style={styles.buttonTextStyle}>Reset Password</Text>
                  </TouchableOpacity>
                </View>
              </KeyboardAvoidingView>
            </View>
          </ScrollView>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    backgroundColor: 'white',
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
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
  },
  buttonTextStyle: {
    color: '#fff',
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
