import React, {useState} from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import {Formik, Form} from 'formik';
import * as yup from 'yup';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import Api from '../../Api';

export default function EditEmployee(props) {
  const [employeeDetails, setEmployeeDetails] = useState(
    props?.route?.params?.employeeDetails,
  );

  const [employeeId, setEmployeeId] = useState(
    props?.route?.params?.employeeDetails.id,
  );

  const errorHandlingSchema = yup.object().shape({
    name: yup.string().required('Name is required'),
    employeeId: yup.string().required('Employee id is required'),
    email: yup
      .string()
      .email('Enter valid Email')
      .required('Email is required'),
    gender: yup
      .string()
      .typeError('Gender is required')
      .required('Gender is required'),
    phoneNumber: yup
      .number()
      .typeError('Enter valid Number')
      .required('Phone number is required'),

    password: yup
      .string()
      .matches(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&])',
        'Password Should contain Uppercase, Lowercase, Numbers and Special Characters',
      )
      .min(8, 'Password Required Minimum 8 characters')
      .required('Password Is Required'),
    // confirmPassword: yup
    //   .string()
    //   .oneOf([yup.ref('password'), null], 'Passwords must match')
    //   .matches(
    //     '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&])',
    //     'Confirm Password Should contain Uppercase, Lowercase, Numbers and Special Characters',
    //   )
    //   .required('Confirm Password Is Required'),
    experience: yup.string().required('Experience is required'),
    designation: yup.string().required('Designation is required'),
    department: yup.string().required('Department is required'),
    address: yup.string().required('Address is required'),
    aadhar: yup.string().required('Aadhar card number is required'),
    panCard: yup.string().required('Pan card number is required'),
    joiningDate: yup.string().required('Joining date is required'),
    // resignedDate: yup.string().required('Resigned date is required'),
  });

  const submit = values => {
    const userId = employeeId;
    Api.put(`api/v1/user/${userId}`, {
      empId: values.employeeId,
      name: values.name,
      email: values.email,
      gender: values.gender,
      phone: values.phoneNumber,
      password: values.password,
      // confirmPassword: values.confirmPassword,
      experience: values.experience,
      designation: values.designation,
      department: values.department,
      address: values.address,
      aadharCard: values.aadhar,
      panCard: values.panCard,
      joiningDate: values.joiningDate,
      // resignedDate: values.resignedDate,
    }).then(res => {
      props.navigation.navigate("employee_list")
    });
  };

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          name: employeeDetails.name,
          employeeId: employeeDetails.empId,
          email: employeeDetails.email,
          gender: employeeDetails.gender,
          phoneNumber: employeeDetails.phone,
          password: employeeDetails.password,
          // confirmPassword: employeeDetails.confirmPassword,
          experience: employeeDetails.experience,
          designation: employeeDetails.designation,
          department: employeeDetails.department,
          address: employeeDetails.address,
          aadhar: employeeDetails.aadharCard,
          panCard: employeeDetails.panCard,
          joiningDate: employeeDetails.joiningDate,
          // resignedDate: employeeDetails.resignedDate,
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
          <View style={{flex: 1}}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.topStyle}>
                <KeyboardAvoidingView enabled>
                  <Text style={styles.label}>Name</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Name"
                      name="name"
                      onChangeText={handleChange('name')}
                      onBlur={handleBlur('name')}
                      value={values.name}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.name}
                    style={styles.errorText}>
                    {touched.name && errors.name}
                  </HelperText>

                  <Text style={styles.label}>Employee ID</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Employee ID"
                      name="employeeId"
                      onChangeText={handleChange('employeeId')}
                      onBlur={handleBlur('employeeId')}
                      value={values.employeeId}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.employeeId}
                    style={styles.errorText}>
                    {touched.employeeId && errors.employeeId}
                  </HelperText>

                  <Text style={styles.label}>Email</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Email"
                      name="email"
                      onChangeText={handleChange('email')}
                      onBlur={handleBlur('email')}
                      value={values.email}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.email}
                    style={styles.errorText}>
                    {touched.email && errors.email}
                  </HelperText>

                  <Text style={styles.label}>Gender</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Choose Gender...',
                        value: null,
                        color: '#9EA0A4',
                      }}
                      items={[
                        {label: 'Male', value: 'Male'},
                        {label: 'Female', value: 'Female'},
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('gender', itemValue);
                      }}
                      name="gender"
                      value={values.gender}
                      useNativeAndroidPickerStyle={true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.gender}
                    style={styles.errorText}>
                    {touched.gender && errors.gender}
                  </HelperText>
                  <Text style={styles.label}>Phone Number</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Phone Number"
                      name="phoneNumber"
                      onChangeText={handleChange('phoneNumber')}
                      onBlur={handleBlur('phoneNumber')}
                      value={values.phoneNumber}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.phoneNumber}
                    style={styles.errorText}>
                    {touched.phoneNumber && errors.phoneNumber}
                  </HelperText>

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
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.password}
                    style={styles.errorText}>
                    {touched.password && errors.password}
                  </HelperText>

                  {/* <Text style={styles.label}>Confirm Password</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      name="confirmPassword"
                      value={values.confirmPassword}
                      placeholder="Confirm Password"
                      secureTextEntry={true}
                      onChangeText={handleChange('confirmPassword')}
                      onBlur={handleBlur('confirmPassword')}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.confirmPassword}
                    style={styles.errorText}>
                    {touched.confirmPassword && errors.confirmPassword}
                  </HelperText> */}

                  <Text style={styles.label}>Experience</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Experience"
                      name="experience"
                      onChangeText={handleChange('experience')}
                      onBlur={handleBlur('experience')}
                      value={values.experience}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.experience}
                    style={styles.errorText}>
                    {touched.experience && errors.experience}
                  </HelperText>

                  <Text style={styles.label}>Designation</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Designation"
                      name="designation"
                      onChangeText={handleChange('designation')}
                      onBlur={handleBlur('designation')}
                      value={values.designation}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.designation}
                    style={styles.errorText}>
                    {touched.designation && errors.designation}
                  </HelperText>

                  <Text style={styles.label}>Department</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Department"
                      name="department"
                      onChangeText={handleChange('department')}
                      onBlur={handleBlur('department')}
                      value={values.department}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.department}
                    style={styles.errorText}>
                    {touched.department && errors.department}
                  </HelperText>

                  <Text style={styles.addressLabel}>Address</Text>
                  <View style={styles.SectionStyle}>
                    <Input
                      name="address"
                      onChangeText={handleChange('address')}
                      onBlur={handleBlur('address')}
                      value={values.address}
                      mode="outlined"
                      multiline
                      numberOfLines={5}
                      underlineColor="transparent"
                      style={styles.addressTextInput}
                      placeholder="Address"
                      placeholderTextColor="gray"
                      theme={{
                        roundness: 5,
                        colors: 'black',
                      }}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.address}
                    style={styles.errorText}>
                    {touched.address && errors.address}
                  </HelperText>

                  <Text style={styles.label}>Aadhar Card</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      name="aadhar"
                      onChangeText={handleChange('aadhar')}
                      onBlur={handleBlur('aadhar')}
                      value={values.aadhar}
                      mode="outlined"
                      multiline
                      numberOfLines={5}
                      underlineColor="transparent"
                      style={styles.inputStyle}
                      placeholder="Aadhar Card Number"
                      placeholderTextColor="gray"
                      theme={{
                        roundness: 5,
                        colors: 'black',
                      }}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.aadhar}
                    style={styles.errorText}>
                    {touched.aadhar && errors.aadhar}
                  </HelperText>
                  <Text style={styles.label}>Pan Card</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      name="Pan Card Number"
                      onChangeText={handleChange('panCard')}
                      onBlur={handleBlur('panCard')}
                      value={values.panCard}
                      mode="outlined"
                      multiline
                      numberOfLines={5}
                      underlineColor="transparent"
                      style={styles.inputStyle}
                      placeholder="Pan Card"
                      placeholderTextColor="gray"
                      theme={{
                        roundness: 5,
                        colors: 'black',
                      }}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.panCard}
                    style={styles.errorText}>
                    {touched.panCard && errors.panCard}
                  </HelperText>
                  <Text style={styles.label}>Joining Date</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Joining Date"
                      name="joiningDate"
                      onChangeText={handleChange('joiningDate')}
                      onBlur={handleBlur('joiningDate')}
                      value={values.joiningDate}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.joiningDate}
                    style={styles.errorText}>
                    {touched.joiningDate && errors.joiningDate}
                  </HelperText>

                  {/* <Text style={styles.label}>Resigned Date</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Resigned Date"
                      name="resignedDate"
                      onChangeText={handleChange('resignedDate')}
                      onBlur={handleBlur('resignedDate')}
                      value={values.resignedDate}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.resignedDate}
                    style={styles.errorText}>
                    {touched.resignedDate && errors.resignedDate}
                  </HelperText> */}

                  <View style={styles.createSectionStyle}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Create</Text>
                    </TouchableOpacity>
                  </View>
                </KeyboardAvoidingView>
              </View>
            </ScrollView>
          </View>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  topStyle: {marginTop: 10},
  addressLabel: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    marginBottom: -5,
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  buttonSectionStyle: {
    width: '100%',
    borderRadius: 10,
    padding: 15,
    paddingTop: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: '70%',
    height: 40,
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    width: '90%',
    alignSelf: 'center',
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  addressTextInput: {
    width: '100%',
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
  pickerSelectView: {
    width: '89%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
});
