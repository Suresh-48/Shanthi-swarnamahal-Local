import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
  PermissionsAndroid,
} from 'react-native';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import {Formik, Form} from 'formik';
import * as yup from 'yup';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/FontAwesome';
import Api from '../../../Api';
import EyeIcon from 'react-native-vector-icons/FontAwesome5';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EmployeeGeneral(props) {
  const [joiningDate, setJoiningDate] = useState('');
  const [relievingDate, setRelievingDate] = useState('');
  const [passwordShown, setPasswordShown] = useState(false);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [employeeDetails, setEmployeeDetails] = useState(
    props?.route?.params?.employeeDetails,
  );
  const [employeeId, setEmployeeId] = useState(
    props?.route?.params?.employeeDetails.id,
  );
  const [imageUrl, setImageUrl] = useState(
    props?.route?.params?.employeeDetails.imageUrl,
  );
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [relievingDatePickerVisibility, setRelievingDatePickerVisibility] =
    useState(false);
  const [userRole, setUserRole] = useState('');
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

  const regexPancard = /([A-Z]){5}([0-9]){4}([A-Z]){1}$/;

  const errorHandlingSchema = yup.object().shape({
    name: yup.string().required('Name is required'),
    employeeId: yup.string().required('Employee Id is required'),
    gender: yup
      .string()
      .typeError('Gender is required')
      .required('Gender is required'),
    phoneNumber: yup
      .string()
      .required('Phone Number is required')
      .matches(phoneRegExp, 'Phone Number is not valid')
      .min(10, 'Enter valid Phone Number')
      .max(10, 'Enter valid Phone Number'),

    alterNativeNumber: yup
      .string()
      .matches(phoneRegExp, 'Alternative Phone Number is not valid')
      .min(10, 'Enter valid Alternative Phone Number')
      .max(10, 'Enter valid Alternative Phone Number')
      .nullable('Enter valid Alternative Phone Number'),

    password: yup
      .string()
      .matches(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])',
        'Password Should Contain Uppercase, Lowercase, Numbers and Special Characters',
      )
      .min(8, 'Password Required Minimum 8 Characters')
      .required('Password is required'),
    // confirmPassword: yup
    //   .string()
    //   .oneOf([yup.ref('password'), null], 'Passwords must match')
    //   .matches(
    //     '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])',
    //     'Confirm Password Should Contain Uppercase, Lowercase, Numbers and Special Characters',
    //   )
    //   .required('Confirm Password Is Required'),
    jobTitle: yup.string().required('Job Title is required'),
    department: yup.string().required('Department is required'),
    address: yup.string().required('Address is required'),
    image: imageUrl
      ? null
      : imageUrl === ''
      ? yup.string().required('Image is required')
      : null,
    aadhar: yup
      .string()
      .matches(phoneRegExp, 'Enter Valid Aadhar Number')
      .required('Aadhar Number is required'),
    panCard: yup
      .string()
      .matches(regexPancard, 'Enter Valid Pan Number')
      .nullable(),
    salary: yup
      .number()
      .typeError('Enter Numbers Only')
      .required('Salary is required'),
    amount: yup
      .number()
      .typeError('Enter Numbers Only')
      .required('Amount (Bank Salary) is required'),
    bikeDetails: yup.string().required('Bike Details is required'),
    // status: yup
    //   .string()
    //   .typeError('Status is required')
    //   .required('Status is required'),

    // resignedDate: yup.string().required('Resigned date is required'),
  });

  const passwordVisibility = () => {
    setPasswordShown(!passwordShown);
  };

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const showRelieveDatePicker = () => {
    setRelievingDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  const hideReliveDatePicker = () => {
    setRelievingDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setJoiningDate(date);
    hideDatePicker();
  };

  const ReliveDateConfirm = date => {
    setRelievingDate(date);
    hideReliveDatePicker();
  };

  const openGallery = () => {
    let options = {
      storageOptions: {
        path: 'images',
      },
      maxWidth: 500,
      maxHeight: 500,
      quality: 1.5,
      includeBase64: true,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        null;
      } else {
        const source = response.assets[0].base64;
        const imagePreview = {
          uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
        };
        setImagePreview(imagePreview);
        setImageUrl(source);
        setImageType(response.assets[0].type);
        Api.put('/api/v1/user/image/upload', {
          employeeId: employeeId,
          image: source,
          imageType: response.assets[0].type,
        });
      }
    });
  };

  const openCamera = async () => {
    const grantedcamera = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'App Camera Permission',
        message: 'App needs access to your camera ',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    const grantedstorage = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      {
        title: 'App Camera Permission',
        message: 'App needs access to your camera ',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (
      grantedcamera === PermissionsAndroid.RESULTS.GRANTED &&
      grantedstorage === PermissionsAndroid.RESULTS.GRANTED
    ) {
      let options = {
        storageOptions: {
          path: 'images',
        },
        maxWidth: 500,
        maxHeight: 500,
        quality: 1.5,
        includeBase64: true,
      };
      launchCamera(options, response => {
        if (response.didCancel) {
          null;
        } else {
          const source = response.assets[0].base64;
          const imagePreview = {
            uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
          };
          setImagePreview(imagePreview);
          setImageUrl(source);
          setImageType(response.assets[0].type);
          Api.put('/api/v1/user/image/upload', {
            employeeId: employeeId,
            image: source,
            imageType: response.assets[0].type,
          });
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  //delete image
  const deleteImage = () => {
    Api.delete(`api/v1/user/image/remove/${employeeId}`).then(res => {
      setImageUrl('');
      setImageType('');
    });
  };

  const submit = values => {
    const userId = employeeId;
    if (values.phoneNumber === values.alterNativeNumber) {
      setAlertModalOpen(true);
    } else {
      Api.put(`api/v1/user/${userId}`, {
        empId: values.employeeId,
        name: values.name,
        email: values.email,
        gender: values.gender,
        phone: values.phoneNumber,
        alterNativeNumber: values.alterNativeNumber,
        password: values.password,
        // confirmPassword: values.confirmPassword,
        jobTitle: values.jobTitle,
        department: values.department,
        address: values.address,
        aadharCard: values.aadhar,
        panCard: values.panCard,
        salary: values.salary,
        bikeDetails: values.bikeDetails,
        remarks: values.remarks,
        status: values.status,
        role: values.role,
        amount: values.amount,
        joiningDate: joiningDate ? joiningDate : employeeDetails.joiningDate,
        relievingDate: relievingDate
          ? relievingDate
          : employeeDetails.relievingDate,
      }).then(res => {
        alert(res?.data?.message);
      });
    }
  };

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setUserRole(userRole);
  };

  useEffect(() => {
    getUserRole();
  }, []);

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          name: employeeDetails.name,
          employeeId: employeeDetails.empId,
          email: employeeDetails.email,
          gender: employeeDetails.gender,
          phoneNumber: employeeDetails.phone,
          alterNativeNumber: employeeDetails.alterNativeNumber,
          password: employeeDetails.password,
          // confirmPassword: employeeDetails.confirmPassword,
          jobTitle: employeeDetails.jobTitle,
          department: employeeDetails.department,
          address: employeeDetails.address,
          image: employeeDetails.imageUrl ? employeeDetails.imageUrl : '',
          aadhar: employeeDetails.aadharCard,
          panCard: employeeDetails.panCard,
          salary: employeeDetails.salary,
          amount: employeeDetails.amount,
          bikeDetails: employeeDetails.bikeDetails,
          remarks: employeeDetails.remarks,
          status: employeeDetails.status,
          joiningDate: employeeDetails.joiningDate,
          relievingDate: employeeDetails.relievingDate,
          role: employeeDetails.role,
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
          <View style={{}}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.topStyle}>
                <KeyboardAvoidingView enabled>
                  <Text style={styles.label}>Name</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Name"
                      name="name"
                      onChangeText={handleChange('name')}
                      onBlur={handleBlur('name')}
                      value={values.name}
                      editable={userRole === 'employee' ? false : true}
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
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Employee ID"
                      name="employeeId"
                      onChangeText={handleChange('employeeId')}
                      onBlur={handleBlur('employeeId')}
                      value={values.employeeId}
                      editable={false}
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
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Email"
                      name="email"
                      onChangeText={handleChange('email')}
                      onBlur={handleBlur('email')}
                      value={values.email}
                      editable={userRole === 'employee' ? false : true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.email}
                    style={styles.errorText}>
                    {touched.email && errors.email}
                  </HelperText>

                  <Text style={styles.label}>Gender</Text>
                  <View
                    style={
                      userRole === 'employee'
                        ? styles.pickerSelectViewDis
                        : styles.pickerSelectView
                    }>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Male',
                        value: 'Male',
                      }}
                      style={{placeholder: {color: 'black'}}}
                      items={[{label: 'Female', value: 'Female'}]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('gender', itemValue);
                      }}
                      name="gender"
                      value={values.gender}
                      useNativeAndroidPickerStyle={true}
                      disabled={userRole === 'employee' ? true : false}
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
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Phone Number"
                      name="phoneNumber"
                      onChangeText={handleChange('phoneNumber')}
                      onBlur={handleBlur('phoneNumber')}
                      value={values.phoneNumber}
                      keyboardType="numeric"
                      maxLength={10}
                      editable={userRole === 'employee' ? false : true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.phoneNumber}
                    style={styles.errorText}>
                    {touched.phoneNumber && errors.phoneNumber}
                  </HelperText>

                  <Text style={styles.label}>Alternative Phone Number</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Alternative Phone Number"
                      name="alterNativeNumber"
                      onChangeText={handleChange('alterNativeNumber')}
                      onBlur={handleBlur('alterNativeNumber')}
                      value={values.alterNativeNumber}
                      keyboardType="numeric"
                      maxLength={10}
                      editable={userRole === 'employee' ? false : true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.alterNativeNumber}
                    style={styles.errorText}>
                    {touched.alterNativeNumber && errors.alterNativeNumber}
                  </HelperText>

                  <Text style={styles.label}>Password</Text>
                  <View
                    style={
                      userRole === 'employee'
                        ? styles.passwordSectionDis
                        : styles.passwordSection
                    }>
                    <TextInput
                      style={styles.passwordText}
                      name="password"
                      value={values.password}
                      placeholder="Password"
                      secureTextEntry={passwordShown ? false : true}
                      onChangeText={handleChange('password')}
                      onBlur={handleBlur('password')}
                      editable={userRole === 'employee' ? false : true}
                    />
                    <EyeIcon
                      name={passwordShown ? 'eye-slash' : 'eye'}
                      size={22}
                      color={'black'}
                      onPress={() => passwordVisibility()}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.password}
                    style={styles.errorText}>
                    {touched.password && errors.password}
                  </HelperText>

                  <Text style={styles.label}>Job Title</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Job Title"
                      name="jobTitle"
                      onChangeText={handleChange('jobTitle')}
                      onBlur={handleBlur('jobTitle')}
                      value={values.jobTitle}
                      editable={userRole === 'employee' ? false : true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.jobTitle}
                    style={styles.errorText}>
                    {touched.jobTitle && errors.jobTitle}
                  </HelperText>

                  <Text style={styles.label}>Department</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Department"
                      name="department"
                      onChangeText={handleChange('department')}
                      onBlur={handleBlur('department')}
                      value={values.department}
                      editable={userRole === 'employee' ? false : true}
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
                      style={
                        userRole === 'employee'
                          ? styles.addressTextInputDis
                          : styles.addressTextInput
                      }
                      placeholder="Address"
                      placeholderTextColor="gray"
                      theme={{
                        roundness: 5,
                        colors: 'black',
                      }}
                      disabled={userRole === 'employee' ? true : false}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.address}
                    style={styles.errorText}>
                    {touched.address && errors.address}
                  </HelperText>

                  <Text style={styles.label}>Upload Image</Text>
                  <View
                    style={
                      userRole === 'employee'
                        ? styles.uploadImageDis
                        : styles.uploadImage
                    }>
                    {imageUrl === '' ? (
                      <TouchableOpacity
                        name="image"
                        onPress={() => {
                          setLaunchModalOpen(true);
                        }}
                        style={styles.eventImage}>
                        <Icon name="cloud-upload" size={40} color="#0D59A9" />
                        <Text name="image" style={styles.eventImageText}>
                          Upload Image
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.alignWidth}>
                        <TouchableOpacity>
                          <Image
                            source={
                              imagePreview ? imagePreview : {uri: imageUrl}
                            }
                            style={styles.uploadImageStyle}
                          />
                        </TouchableOpacity>
                        {userRole === 'employee' ? null : (
                          <View style={styles.imageView}>
                            <TouchableOpacity
                              style={styles.uploadButton}
                              onPress={() => setLaunchModalOpen(true)}>
                              <Text style={styles.imageUpload}>
                                Upload Image
                              </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={styles.removeButton}
                              onPress={() => {
                                setOpenDeleteModal(true);
                              }}>
                              <Text style={styles.imageUpload}>
                                Remove Image
                              </Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    )}
                  </View>
                  {imageUrl === '' ? (
                    <HelperText
                      type="error"
                      visible={errors.image}
                      style={styles.errorText}>
                      {touched.image && errors.image}
                    </HelperText>
                  ) : null}

                  <Text style={styles.label}>Aadhar Card</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      name="aadhar"
                      onChangeText={handleChange('aadhar')}
                      onBlur={handleBlur('aadhar')}
                      value={values.aadhar}
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Aadhar Card Number"
                      maxLength={12}
                      editable={userRole === 'employee' ? false : true}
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
                      name="panCard"
                      onChangeText={handleChange('panCard')}
                      onBlur={handleBlur('panCard')}
                      value={values.panCard}
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Pan Card"
                      maxLength={10}
                      editable={userRole === 'employee' ? false : true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.panCard}
                    style={styles.errorText}>
                    {touched.panCard && errors.panCard}
                  </HelperText>

                  <Text style={styles.label}>Salary</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      name="salary"
                      onChangeText={handleChange('salary')}
                      onBlur={handleBlur('salary')}
                      value={values.salary}
                      mode="outlined"
                      numberOfLines={5}
                      underlineColor="transparent"
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Enter Salary"
                      keyboardType="numeric"
                      editable={userRole === 'employee' ? false : true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.salary}
                    style={styles.errorText}>
                    {touched.salary && errors.salary}
                  </HelperText>

                  <Text style={styles.label}>Amount (Bank Salary)</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      name="amount"
                      onChangeText={handleChange('amount')}
                      onBlur={handleBlur('amount')}
                      value={values.amount}
                      mode="outlined"
                      underlineColor="transparent"
                      style={styles.inputStyle}
                      placeholder="Enter Amount"
                      placeholderTextColor="gray"
                      keyboardType="numeric"
                      editable={userRole === 'employee' ? false : true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.amount}
                    style={styles.errorText}>
                    {touched.amount && errors.amount}
                  </HelperText>

                  <Text style={styles.label}>Bike Details</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      name="bikeDetails"
                      onChangeText={handleChange('bikeDetails')}
                      onBlur={handleBlur('bikeDetails')}
                      value={values.bikeDetails}
                      mode="outlined"
                      numberOfLines={5}
                      underlineColor="transparent"
                      style={
                        userRole === 'employee'
                          ? styles.inputStyleDis
                          : styles.inputStyle
                      }
                      placeholder="Enter Bike Details"
                      editable={userRole === 'employee' ? false : true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.bikeDetails}
                    style={styles.errorText}>
                    {touched.bikeDetails && errors.bikeDetails}
                  </HelperText>

                  <Text style={styles.label}>Role</Text>
                  <View
                    style={
                      userRole === 'employee'
                        ? styles.pickerSelectViewDis
                        : styles.pickerSelectView
                    }>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select Role',
                        value: null,
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={
                        userRole === 'admin'
                          ? [{label: 'Employee', value: 'employee'}]
                          : [
                              {label: 'Employee', value: 'employee'},
                              {label: 'Admin', value: 'admin'},
                            ]
                      }
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('role', itemValue);
                      }}
                      name="role"
                      value={values.role}
                      useNativeAndroidPickerStyle={true}
                      disabled={userRole === 'employee' ? true : false}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.role}
                    style={styles.errorText}>
                    {touched.role && errors.role}
                  </HelperText>

                  <Text style={styles.label}>Status</Text>
                  <View
                    style={
                      userRole === 'employee'
                        ? styles.pickerSelectViewDis
                        : styles.pickerSelectView
                    }>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Active',
                        value: true,
                      }}
                      style={{placeholder: {color: 'black'}}}
                      items={[{label: 'In-Active', value: false}]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('status', itemValue);
                      }}
                      name="status"
                      value={values.status}
                      useNativeAndroidPickerStyle={true}
                      disabled={userRole === 'employee' ? true : false}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.status}
                    style={styles.errorText}>
                    {touched.status && errors.status}
                  </HelperText>

                  <Text style={styles.label}>Joining Date</Text>
                  <View style={styles.panSectionStyle}>
                    <TouchableOpacity
                      style={
                        userRole === 'employee'
                          ? styles.dateInputStyleDis
                          : styles.dateInputStyle
                      }
                      onPress={showDatePicker}
                      disabled={userRole === 'employee' ? true : false}>
                      <Icon name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !joiningDate
                            ? {paddingLeft: 10, color: 'black', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          joiningDate
                            ? moment(joiningDate).format('DD MMM YYYY')
                            : employeeDetails.joiningDate
                            ? moment(employeeDetails.joiningDate).format(
                                'DD MMM YYYY',
                              )
                            : 'Select Joining date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleDateConfirm}
                        onCancel={hideDatePicker}
                        value={values.joiningDate}
                      />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.label}>Resigned Date</Text>
                  <View style={styles.resignSectionStyle}>
                    <TouchableOpacity
                      style={
                        userRole === 'employee'
                          ? styles.dateInputStyleDis
                          : styles.dateInputStyle
                      }
                      onPress={showRelieveDatePicker}
                      disabled={userRole === 'employee' ? true : false}>
                      <Icon name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !relievingDate
                            ? {paddingLeft: 10, color: 'black', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          relievingDate
                            ? moment(relievingDate).format('DD MMM YYYY')
                            : employeeDetails.relievingDate
                            ? moment(employeeDetails.relievingDate).format(
                                'DD MMM YYYY',
                              )
                            : 'Select Resigned date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={relievingDatePickerVisibility}
                        mode="date"
                        onConfirm={ReliveDateConfirm}
                        onCancel={hideReliveDatePicker}
                        value={values.relievingDate}
                      />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.label}>Remarks</Text>
                  <View style={styles.SectionStyle}>
                    <Input
                      name="remarks"
                      onChangeText={handleChange('remarks')}
                      onBlur={handleBlur('remarks')}
                      value={values.remarks}
                      mode="outlined"
                      multiline
                      numberOfLines={5}
                      underlineColor="transparent"
                      style={
                        userRole === 'employee'
                          ? styles.addressTextInputDis
                          : styles.addressTextInput
                      }
                      placeholder="Remarks"
                      placeholderTextColor="gray"
                      theme={{
                        roundness: 5,
                        colors: 'black',
                      }}
                      disabled={userRole === 'employee' ? true : false}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.remarks}
                    style={styles.errorText}>
                    {touched.remarks && errors.remarks}
                  </HelperText>
                  {userRole === 'employee' ? null : (
                    <View style={styles.createSectionStyle}>
                      <TouchableOpacity
                        style={styles.createButton}
                        onPress={handleSubmit}>
                        <Text style={styles.createButtonText}>
                          Save Changes
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </KeyboardAvoidingView>
              </View>
            </ScrollView>
          </View>
        )}
      </Formik>

      <Modal animationType="slide" transparent={true} visible={alertModalOpen}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 14, fontWeight: 'bold'}}>
              "Phone Number" and "Alternative Phone Number" should not be
              same...!!!
            </Text>
            <View>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#0D59A9',
                  borderRadius: 10,
                  margin: 30,
                }}
                onPress={() => {
                  setAlertModalOpen(false);
                }}>
                <Text style={{color: '#fff'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={openDeleteModal}
        onRequestClose={() => setOpenDeleteModal(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to Delete Image ?
            </Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'gray',
                  borderRadius: 10,
                  margin: 30,
                  marginRight: 10,
                }}
                onPress={() => {
                  setOpenDeleteModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#D22B2B',
                  borderRadius: 10,
                  margin: 30,
                  marginLeft: 10,
                }}
                onPress={() => {
                  setOpenDeleteModal(false);
                  deleteImage();
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={launchModalOpen}
        onRequestClose={() => setLaunchModalOpen(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <View style={{alignItems: 'center'}}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'gray',
                  borderRadius: 10,
                  margin: 10,
                }}
                onPress={() => {
                  openCamera();
                  setLaunchModalOpen(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Camera</Text>
              </TouchableOpacity>
              <Text style={{fontWeight: 'bold'}}>OR</Text>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#0D59A9',
                  borderRadius: 10,
                  margin: 10,
                }}
                onPress={() => {
                  openGallery();
                  setLaunchModalOpen(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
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
  passwordText: {width: 280, color: 'black'},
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
    marginTop: 3,
  },
  passwordSectionDis: {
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
    marginTop: 3,
    backgroundColor: '#dddddd',
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  resignSectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 20,
  },
  panSectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 20,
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
    flexDirection: 'row',
    color: 'black',
  },
  inputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    color: 'black',
    backgroundColor: '#dddddd',
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  dateInputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    backgroundColor: '#dddddd',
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
  addressTextInputDis: {
    width: '100%',
    backgroundColor: '#dddddd',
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
    width: '90%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  pickerSelectViewDis: {
    width: '90%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
    backgroundColor: '#dddddd',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  uploadImage: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingBottom: 0,
    paddingTop: 0,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  uploadImageDis: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingBottom: 20,
    paddingTop: 0,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  eventImage: {
    marginTop: 5,
    width: '100%',
    height: 150,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    borderColor: 'gray',
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  eventImageText: {
    justifyContent: 'center',
    alignSelf: 'center',
    color: 'gray',
    padding: 10,
  },
  alignWidth: {width: '100%'},
  remarksSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 5,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  uploadImageStyle: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginTop: 5,
  },
  imageView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 16,
  },
  uploadButton: {
    width: 100,
    backgroundColor: '#0D59A9',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  removeButton: {
    width: 100,
    backgroundColor: '#D22B2B',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  imageUpload: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  modalViewAudio: {
    width: 300,
    // height: 200,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: '#dfe0e2',
    padding: 30,
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
});
