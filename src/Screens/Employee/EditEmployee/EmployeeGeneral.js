import React, {useState} from 'react';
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
  ActivityIndicator,
  Platform,
} from 'react-native';
import {TextInput as Input, HelperText} from 'react-native-paper';
import {Formik} from 'formik';
import * as yup from 'yup';
import RNPickerSelect from 'react-native-picker-select';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/FontAwesome';
import Api from '../../../Api';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import CancelIcon from 'react-native-vector-icons/Feather';
import RNFetchBlob from 'rn-fetch-blob';

export default function EmployeeGeneral(props) {
  const [joiningDate, setJoiningDate] = useState('');
  const [relievingDate, setRelievingDate] = useState('');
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
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [downloadImg, setDownloadImg] = useState('');
  const [userRole, setUserRole] = useState(props?.route?.params?.userRole);
  const [dataAccess, setDataAccess] = useState(
    props?.route?.params?.dataAccess,
  );

  const checkPermission = async () => {
    if (Platform === 'ios') {
      downloadImage();
    } else {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission Required',
            message: 'App needs access to your storage to download photos',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          downloadImage('Storage Permission Not Granted');
        } else {
          alert();
        }
      } catch (error) {
        console.warn(error);
      }
    }
  };

  const downloadImage = () => {
    let date = new Date();
    let image_URL = downloadImg;
    let ext = getExtension(image_URL);
    ext = '.' + ext[0];

    //Get Config and fs from RNFetchBlob
    const {config, fs} = RNFetchBlob;
    let PictureDir = fs.dirs.PictureDir;
    let options = {
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        path:
          PictureDir +
          '/image_' +
          Math.floor(date.getTime() + date.getSeconds() / 2) +
          ext,
        description: 'Image',
      },
    };
    config(options)
      .fetch('GET', image_URL)
      .then(res => {
        // Showing alert after successful downloading
        alert('Image Downloaded Successfully.');
      });
  };

  const getExtension = filename => {
    return /[.]/.exec(filename) ? /[^.]+$/.exec(filename) : undefined;
  };

  const emailValidation =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

  const regexPancard = /([A-Z]){5}([0-9]){4}([A-Z]){1}$/;

  const errorHandlingSchema = yup.object().shape({
    name: yup.string().required('Name is required'),

    email: yup
      .string()
      .matches(emailValidation, 'E-mail is Not Valid')
      .typeError('Enter Valid E-mail'),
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

    jobTitle: yup.string().required('Job Title is required'),
    department: yup.string().nullable(),
    address: yup.string().required('Address is required'),
    image: imageUrl
      ? null
      : imageUrl === ''
      ? yup
          .string()
          .typeError('Image is required')
          .required('Image is required')
      : null,
    aadhar: yup
      .string()
      .min(12, 'Aadhar must be at least 12 characters')
      .required('Aadhar Number is required'),
    panCard: yup
      .string()
      .matches(regexPancard, 'Enter Valid Pan Number')
      .nullable(),
    salary: yup
      .number()
      .typeError('Enter Numbers Only')
      .required('Cash is required'),
    amount: yup
      .number()
      .typeError('Enter Numbers Only')
      .required('Amount (Bank Salary) is required'),
    // bikeDetails: yup.string().required('Bike Details is required'),
  });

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
      maxWidth: 1000,
      maxHeight: 1000,
      quality: 0.8,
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
        maxWidth: 1000,
        maxHeight: 1000,
        quality: 0.8,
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
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  const submit = values => {
    setIsLoading(true);
    const userId = employeeId;
    if (values.phoneNumber === values.alterNativeNumber) {
      setIsLoading(false);
      setAlertModalOpen(true);
    } else {
      Api.put(`api/v1/user/${userId}`, {
        empId: values.employeeId,
        name: values.name,
        email: values.email,
        gender: values.gender,
        phone: values.phoneNumber,
        alterNativeNumber: values.alterNativeNumber,
        jobTitle: values.jobTitle,
        department: values.department,
        address: values.address,
        aadhar: values.aadhar,
        panCard: values.panCard,
        salary: values.salary,
        pf: values.pf,
        bikeDetails: values.bikeDetails,
        remarks: values.remarks,
        status: values.status,
        amount: values.amount,
        joiningDate: joiningDate ? joiningDate : employeeDetails.joiningDate,
        relievingDate: relievingDate
          ? relievingDate
          : employeeDetails.relievingDate,
        image: imageUrl,
        imageType: imageType,
      })
        .then(res => {
          const data = res.data.editUser;
          updateEmployeeForAttendance(data);
        })
        .catch(error => {
          setIsLoading(false);
          if (error.response && error.response.status >= 400) {
            let errorMessage;
            const errorRequest = error.response.request;
            if (errorRequest && errorRequest.response) {
              errorMessage = JSON.parse(errorRequest.response).message;
            }
            alert('User Phone Number Already Exist!!');
          }
        });
    }
  };

  const updateEmployeeForAttendance = userData => {
    axios
      .put(
        'https://n4sx1po7si.execute-api.ap-south-1.amazonaws.com/dev/api/v1/attendance/update/face',
        {
          image: imageUrl,
          imageType: imageType,
          name: userData?.name,
          empData: userData,
        },
      )
      .then(response => {
        setIsLoading(false);
        props.navigation.navigate('employee_list', {
          index: props?.route?.params?.index,
          empId: props?.route?.params?.employeeDetails?.id,
        });
        if (response.status === 200) {
          alert(response?.data?.message);
          //  props.navigation.navigate('employee_list');
        } else {
          alert(response.data.message);
        }
      })
      .catch(error => {
        console.log('error', error);
        alert('Updated Succesfully!!');
        setIsLoading(false);
        props.navigation.navigate('employee_list', {
          index: props?.route?.params?.index,
          empId: props?.route?.params?.employeeDetails?.id,
        });
      });
  };

  return (
    <View style={styles.mainView}>
      {userRole === 'super_admin' || dataAccess[0]?.empEdit ? (
        <Formik
          initialValues={{
            name: employeeDetails.name,
            employeeId: employeeDetails.empId,
            email: employeeDetails.email,
            gender: employeeDetails.gender,
            phoneNumber: employeeDetails.phone,
            alterNativeNumber: employeeDetails.alterNativeNumber,
            jobTitle: employeeDetails.jobTitle,
            department: employeeDetails.department,
            address: employeeDetails.address,
            image: imageUrl ? null : '',
            aadhar: employeeDetails.aadharCard,
            panCard: employeeDetails.panCard,
            salary: employeeDetails.salaryAmount,
            amount: employeeDetails.cashAmount,
            pf: employeeDetails.pf,
            bikeDetails: employeeDetails.bikeDetails,
            remarks: employeeDetails.remarks,
            status: employeeDetails.status,
            joiningDate: employeeDetails.joiningDate,
            relievingDate: employeeDetails.relievingDate,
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
            <View style={{flex: 1, justifyContent: 'center'}}>
              {isLoading ? (
                <ActivityIndicator size={38} color={'#0D59A9'} />
              ) : (
                <ScrollView
                  keyboardShouldPersistTaps="handled"
                  showsVerticalScrollIndicator={false}>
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
                          style={styles.inputStyleDis}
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
                          style={styles.inputStyle}
                          placeholder="Email"
                          name="email"
                          onChangeText={handleChange('email')}
                          onBlur={handleBlur('email')}
                          value={values.email}
                          autoCapitalize="none"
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
                          onChangeText={text => {
                            // Remove commas and dots from the input
                            const cleanedText = text.replace(/[,\.]/g, '');
                            handleChange('phoneNumber')(cleanedText);
                          }}
                          onBlur={handleBlur('phoneNumber')}
                          value={values.phoneNumber}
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

                      <Text style={styles.label}>Alternative Phone Number</Text>
                      <View style={styles.SectionStyle}>
                        <TextInput
                          style={styles.inputStyle}
                          placeholder="Alternative Phone Number"
                          name="alterNativeNumber"
                          onChangeText={text => {
                            // Remove commas and dots from the input
                            const cleanedText = text.replace(/[,\.]/g, '');
                            handleChange('alterNativeNumber')(cleanedText);
                          }}
                          onBlur={handleBlur('alterNativeNumber')}
                          value={values.alterNativeNumber}
                          keyboardType="numeric"
                          maxLength={10}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.alterNativeNumber}
                        style={styles.errorText}>
                        {touched.alterNativeNumber && errors.alterNativeNumber}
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

                      <Text style={styles.label}>Upload Image</Text>
                      <View style={styles.uploadImage}>
                        {imageUrl === '' ? (
                          <TouchableOpacity
                            name="image"
                            onPress={() => {
                              setLaunchModalOpen(true);
                            }}
                            style={styles.eventImage}>
                            <Icon
                              name="cloud-upload"
                              size={40}
                              color="#0D59A9"
                            />
                            <Text name="image" style={styles.eventImageText}>
                              Upload Image
                            </Text>
                          </TouchableOpacity>
                        ) : (
                          <View style={styles.alignWidth}>
                            <TouchableOpacity
                              onPress={() => {
                                setOpenModal(imagePreview ? false : true);
                                setDownloadImg(imageUrl);
                              }}>
                              <Image
                                source={
                                  imagePreview ? imagePreview : {uri: imageUrl}
                                }
                                style={styles.uploadImageStyle}
                              />
                            </TouchableOpacity>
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
                                  setImageUrl('');
                                }}>
                                <Text style={styles.imageUpload}>
                                  Remove Image
                                </Text>
                              </TouchableOpacity>
                            </View>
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
                          onChangeText={text => {
                            // Remove commas and dots from the input
                            const cleanedText = text.replace(/[,\.]/g, '');
                            handleChange('aadhar')(cleanedText);
                          }}
                          onBlur={handleBlur('aadhar')}
                          value={values.aadhar}
                          style={styles.inputStyle}
                          placeholder="Aadhar Card Number"
                          maxLength={12}
                          keyboardType="numeric"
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
                          style={styles.inputStyle}
                          placeholder="Pan Card"
                          maxLength={10}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.panCard}
                        style={styles.errorText}>
                        {touched.panCard && errors.panCard}
                      </HelperText>

                      <Text style={styles.label}>Cash</Text>
                      <View style={styles.SectionStyle}>
                        <TextInput
                          name="salary"
                          onChangeText={text => {
                            // Remove commas and dots from the input
                            const cleanedText = text.replace(/[,\.]/g, '');
                            handleChange('salary')(cleanedText);
                          }}
                          onBlur={handleBlur('salary')}
                          value={values.salary}
                          mode="outlined"
                          numberOfLines={5}
                          underlineColor="transparent"
                          style={styles.inputStyle}
                          placeholder="Enter Salary"
                          keyboardType="numeric"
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
                          onChangeText={text => {
                            // Remove commas and dots from the input
                            const cleanedText = text.replace(/[,\.]/g, '');
                            handleChange('amount')(cleanedText);
                          }}
                          onBlur={handleBlur('amount')}
                          value={values.amount}
                          mode="outlined"
                          underlineColor="transparent"
                          style={styles.inputStyle}
                          placeholder="Enter Amount"
                          placeholderTextColor="gray"
                          keyboardType="numeric"
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.amount}
                        style={styles.errorText}>
                        {touched.amount && errors.amount}
                      </HelperText>

                      <Text style={styles.label}>PF</Text>
                      <View style={styles.SectionStyle}>
                        <TextInput
                          name="pf"
                          onChangeText={handleChange('pf')}
                          onBlur={handleBlur('pf')}
                          value={values.pf}
                          style={styles.inputStyle}
                          placeholder="Enter PF"
                          maxLength={10}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.pf}
                        style={styles.errorText}>
                        {touched.pf && errors.pf}
                      </HelperText>

                      <Text style={styles.label}>Bike Details</Text>
                      <View style={styles.SectionStyle}>
                        <TextInput
                          name="bikeDetails"
                          onChangeText={handleChange('bikeDetails')}
                          onBlur={handleBlur('bikeDetails')}
                          value={values.bikeDetails}
                          style={styles.inputStyle}
                          placeholder="Enter Bike Details"
                          maxLength={10}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.bikeDetails}
                        style={styles.errorText}>
                        {touched.bikeDetails && errors.bikeDetails}
                      </HelperText>

                      <Text style={styles.label}>Status</Text>
                      <View style={styles.pickerSelectView}>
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
                          style={styles.dateInputStyle}
                          onPress={showDatePicker}>
                          <Icon name="calendar" size={22} color="#0D59A9" />
                          <Text
                            style={
                              !joiningDate
                                ? {
                                    paddingLeft: 10,
                                    color: 'black',
                                    fontSize: 15,
                                  }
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
                            maximumDate={new Date()}
                            minimumDate={
                              userRole === 'super_admin' ? null : new Date()
                            }
                          />
                        </TouchableOpacity>
                      </View>

                      <Text style={styles.label}>Resigned Date</Text>
                      <View style={styles.resignSectionStyle}>
                        <TouchableOpacity
                          style={styles.dateInputStyle}
                          onPress={showRelieveDatePicker}>
                          <Icon name="calendar" size={22} color="#0D59A9" />
                          <Text
                            style={
                              !relievingDate
                                ? {
                                    paddingLeft: 10,
                                    color: 'black',
                                    fontSize: 15,
                                  }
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
                            minimumDate={
                              userRole === 'super_admin' ? null : new Date()
                            }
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
                          style={styles.addressTextInput}
                          placeholder="Remarks"
                          placeholderTextColor="gray"
                          theme={{
                            roundness: 5,
                            colors: 'black',
                          }}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.remarks}
                        style={styles.errorText}>
                        {touched.remarks && errors.remarks}
                      </HelperText>
                      <View style={styles.createSectionStyle}>
                        <TouchableOpacity
                          style={styles.createButton}
                          onPress={handleSubmit}>
                          <Text style={styles.createButtonText}>
                            Save Changes
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </KeyboardAvoidingView>
                  </View>
                </ScrollView>
              )}
            </View>
          )}
        </Formik>
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text>No Permission!</Text>
        </View>
      )}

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

      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.centeredView}>
          <View
            style={{
              width: '100%',
              alignItems: 'center',
              padding: 20,
            }}>
            <CancelIcon
              name="x-circle"
              size={40}
              style={styles.iconStyle}
              onPress={() => setOpenModal(false)}
            />
          </View>
          <View style={styles.modalView}>
            <Image source={{uri: downloadImg}} style={styles.empDoc} />
          </View>
          <View style={styles.imgSectionStyle}>
            <TouchableOpacity
              style={styles.buttonStyle}
              activeOpacity={0.5}
              onPress={checkPermission}>
              <Text style={styles.buttonTextStyle}>Download</Text>
            </TouchableOpacity>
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
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    color: 'black',
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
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
    width: '90%',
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
  inputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    backgroundColor: '#dddddd',
    color: 'black',
  },
  centeredView: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
    justifyContent: 'center',
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'black',
  },
  modalView: {
    width: 350,
    height: 410,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  empDoc: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    // resizeMode: 'contain',
    // resizeMode:'center',
    // resizeMode:'cover',
    resizeMode: 'stretch',
  },
  imgSectionStyle: {
    width: '100%',
    height: '10%',
    padding: 30,
    marginBottom: 30,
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
});
