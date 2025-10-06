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
import EyeIcon from 'react-native-vector-icons/FontAwesome5';

export default function ForgotPassword({navigation}) {
  const [newPasswordShown, setNewPasswordShown] = useState(false);
  const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);

  const errorHandlingSchema = yup.object().shape({
    phoneNumber: yup
      .number()
      .typeError('Enter Valid Name')
      .test(
        'len',
        'Enter Valid Name',
        val => val && val.toString().length === 10,
      )
      .required('Phone Number is required'),
    newPassword: yup
      .string()
      .matches(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])',
        'Password Should Contain Uppercase, Lowercase, Numbers and Special Characters',
      )
      .min(8, 'Password Required Minimum 8 Characters')
      .required('Password is required'),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('newPassword'), null], 'Passwords must match')
      .matches(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])',
        'Confirm Password Should Contain Uppercase, Lowercase, Numbers and Special Characters',
      )
      .required('Confirm Password is required'),
  });

  const newPasswordVisibility = () => {
    setNewPasswordShown(!newPasswordShown);
  };

  const confirmPasswordVisibility = () => {
    setConfirmPasswordShown(!confirmPasswordShown);
  };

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
            showsVerticalScrollIndicator={false}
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
                    value={values.phoneNumber}
                  />
                </View>
                <HelperText
                  type="error"
                  visible={errors.phoneNumber}
                  style={styles.errorText}>
                  {touched.phoneNumber && errors.phoneNumber}
                </HelperText>

                <Text style={styles.label}>New Password</Text>
                <View style={styles.passwordSection}>
                  <TextInput
                    style={styles.passwordText}
                    name="newPassword"
                    value={values.newPassword}
                    placeholder="New Password"
                    secureTextEntry={newPasswordShown ? false : true}
                    onChangeText={handleChange('newPassword')}
                    onBlur={handleBlur('newPassword')}
                  />
                  <EyeIcon
                    name={newPasswordShown ? 'eye-slash' : 'eye'}
                    size={22}
                    color={'black'}
                    onPress={() => newPasswordVisibility()}
                  />
                </View>
                <HelperText
                  type="error"
                  visible={errors.newPassword}
                  style={styles.errorText}>
                  {touched.newPassword && errors.newPassword}
                </HelperText>

                <Text style={styles.label}>Confirm Password</Text>
                <View style={styles.passwordSection}>
                  <TextInput
                    style={styles.passwordText}
                    name="confirmPassword"
                    value={values.confirmPassword}
                    placeholder="Confirm Password"
                    secureTextEntry={confirmPasswordShown ? false : true}
                    onChangeText={handleChange('confirmPassword')}
                    onBlur={handleBlur('confirmPassword')}
                  />
                  <EyeIcon
                    name={confirmPasswordShown ? 'eye-slash' : 'eye'}
                    size={22}
                    color={'black'}
                    onPress={() => confirmPasswordVisibility()}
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
  passwordText: {width: 280},
  passwordSection: {
    borderWidth: 1,
    borderColor: 'black',
    height: 45,
    width: '90%',
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    paddingLeft: 8,
    paddingRight: 15,
  },
});
