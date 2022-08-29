import React from 'react';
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

export default function EditEmployee() {
  const errorHandlingSchema = yup.object().shape({
    name: yup.string().required('Name is required'),
    employeeId: yup.string().required('Employee ID is required'),
    phoneNumber: yup
      .number()
      .typeError('Enter Valid Number')
      .required('Phone number is required'),
    email: yup
      .string()
      .email('Enter valid Email')
      .required('Email is required'),
    jobTitle: yup.string().required('Job Title is requird'),
    role: yup
      .string()
      .typeError('Role is required')
      .required('Role is required'),
    experience: yup.string().required('Experience is required'),
    department: yup.string().required('Department is Required'),
    designation: yup.string().required('Designation'),
    joiningDate: yup.string().required('Joining date is required'),
    resignedDate: yup.string().required('Resigned date is required'),
    status: yup
      .string()
      .typeError('Role is required')
      .required('Status is required'),
    address: yup.string().required('Address is required'),
    document: yup.string().required('Document'),
  });

  const submit = values => {
    Api.put(`api/v1/employee/create/${''}`, {
      name: '',
      employeeId: '',
      phone: '',
      email: '',
      jobTitle: '',
      role: '',
      experience: '',
      department: '',
      designation: '',
      joinDate: '',
      resignDate: '',
      status: '',
      address: '',
      aadharNumber: '',
      panNumber: '',
    }).then(res => {
      console.log('res', res);
    });
  };

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          name: '',
          employeeId: '',
          phone: '',
          email: '',
          jobTitle: '',
          role: '',
          experience: '',
          department: '',
          designation: '',
          joinDate: '',
          resignDate: '',
          status: '',
          address: '',
          aadharNumber: '',
          panNumber: '',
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
          <View>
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

                  <Text style={styles.label}>Job Title</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Job Title"
                      name="jobTitle"
                      onChangeText={handleChange('jobTitle')}
                      onBlur={handleBlur('jobTitle')}
                      value={values.jobTitle}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.jobTitle}
                    style={styles.errorText}>
                    {touched.jobTitle && errors.jobTitle}
                  </HelperText>

                  <Text style={styles.label}>Role</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Choose Role...',
                        value: null,
                        color: '#9EA0A4',
                      }}
                      // items={this.state.users.map((user, id) => ({
                      //   label: user.User[0].firstName,
                      //   value: user.userId,
                      //   color: 'black',
                      // }))}
                      items={[
                        {label: 'Role 1', value: 'Role1'},
                        {label: 'Role 2', value: 'Role2'},
                        {label: 'Role 3', value: 'Role3'},
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('role', itemValue);
                      }}
                      value={values.role}
                      useNativeAndroidPickerStyle={true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.role}
                    style={styles.errorText}>
                    {touched.role && errors.role}
                  </HelperText>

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

                  <Text style={styles.label}>Resigned Date</Text>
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
                  </HelperText>

                  <Text style={styles.label}>Status</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Choose Status...',
                        value: null,
                        color: '#9EA0A4',
                      }}
                      // items={this.state.users.map((user, id) => ({
                      //   label: user.User[0].firstName,
                      //   value: user.userId,
                      //   color: 'black',
                      // }))}
                      items={[
                        {label: 'Active', value: 'Active'},
                        {label: 'InActive', value: 'InActive'},
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('status', itemValue);
                      }}
                      name="status"
                      value={values.status}
                      useNativeAndroidPickerStyle={true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.status}
                    style={styles.errorText}>
                    {touched.status && errors.status}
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

                  <Text style={styles.label}>Document</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Document"
                      name="document"
                      onChangeText={handleChange('document')}
                      onBlur={handleBlur('document')}
                      value={values.document}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.document}
                    style={styles.errorText}>
                    {touched.document && errors.document}
                  </HelperText>

                  <View style={styles.createSectionStyle}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Save Changes</Text>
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
