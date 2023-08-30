import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Modal,
  TouchableHighlight,
  TouchableOpacity,
  TouchableWithoutFeedback,
  PermissionsAndroid,
  Image,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import moment from 'moment-timezone';
import {launchCamera} from 'react-native-image-picker';
import Api from '../../Api';
import * as yup from 'yup';
import {Formik} from 'formik';
import CancelIcon from 'react-native-vector-icons/Feather';
import {HelperText} from 'react-native-paper';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import RNPickerSelect from 'react-native-picker-select';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FaceApp() {
  const [modalVisible, setModalVisible] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [permissionModal, setPermissionModal] = useState(false);
  const [leaveModal, setLeaveModal] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const [selectedDate, setSelectedDate] = useState();
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isInTimePickerVisible, setInTimePickerVisibility] = useState(false);
  const [selectedInTime, setSelectedInTime] = useState();
  const [isOutTimePickerVisible, setOutTimePickerVisibility] = useState(false);
  const [selectedOutTime, setSelectedOutTime] = useState();
  const [typeOfPermission, setTypeOfPermission] = useState();
  const [typeOfFloor, setTypeOfFloor] = useState();
  const [role, setRole] = useState('');
  const [userId, setUserId] = useState();
  const isFocused = useIsFocused();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  const [showResponseMessage, setShowResponseMessage] = useState(false);
  const [isFromDatePickerVisible, setFromDatePickerVisibility] =
    useState(false);
  const [isToDatePickerVisible, setToDatePickerVisibility] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFromDate, setSelectedFromDate] = useState('');
  const [selectedToDate, setSelectedToDate] = useState('');

  const permissionErrorSchema = yup.object().shape({
    user: yup
      .string()
      .typeError('User is required')
      .required('User is required'),
    selectedDate: yup.string().required('Date is required'),
    typeOfPermission: yup
      .string()
      .typeError('Type of Permission is required')
      .required('Type of Permission is required'),
    reason: yup.string().required('Reason is required'),
    typeOfFloor: yup
      .string()
      .typeError('Type of Floor is required')
      .required('Type of Floor is required'),
    section: yup.string().required('Section is required'),
    selectedOutTime: yup.string().required('Out Time is required'),
    // selectedInTime: yup.string().required('In Time is required'),
    approvedBy: yup
      .string()
      .typeError('Approved by is required')
      .required('Approved by is required'),
  });

  const leaveErrorSchema = yup.object().shape({
    user: yup
      .string()
      .typeError('User is required')
      .required('User is required'),
    typeOfLeave: yup.string().required('Type of leave is required'),
    selectedFromDate: yup.string().required('Date is required'),
     selectedToDate: yup.string().required('Date is required'),
    reason: yup.string().required('Reason is required'),
    typeOfFloor: yup
      .string()
      .typeError('Type Of Floor is required')
      .required('Type Of Floor is required'),
    section: yup.string().required('Section is required'),
    approvedBy: yup
      .string()
      .typeError('Approved By is required')
      .required('Approved By is required'),
  });

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setRole(userRole);
  };

  useEffect(() => {
    if (isFocused) {
      getUserRole();
      getDateAndTimeVallidations();
      setSelectedFromDate('');
      setSelectedToDate('');
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused, userDetails]);

  const getDateAndTimeVallidations = () => {
    const getCurrentDate = () => {
      const currentDate = new Date();
      const year = currentDate.getFullYear();
      const month = String(currentDate.getMonth() + 1).padStart(2, '0');
      const day = String(currentDate.getDate()).padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;
      return formattedDate;
    };

    // Get the current date and set it to the state variable
    setSelectedDate(getCurrentDate());

    const getCurrentTime = () => {
      const currentTime = new Date();
      const hours = currentTime.getHours();
      const minutes = currentTime.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const twelveHourFormat = hours % 12 || 12;
      const formattedTime = `${String(twelveHourFormat).padStart(
        2,
        '0',
      )}:${String(minutes).padStart(2, '0')} ${ampm}`;
      return formattedTime;
    };

    // Get the current time and set it to the state variable
    setSelectedOutTime(getCurrentTime());
  };

  const captureImageAttendance = async () => {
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

          if (source === '' || source === undefined || source === null) {
            alert('Please Capture the Image');
          } else {
            setIsLoading(true);
            Api.post('api/v1/attendance/search/face', {
              image: source,
              imageType: response.assets[0].type,
            }).then(response => {
              const status = response.status;
              if (status === 201) {
                showAlertFor3Seconds(response.data.message);
                setIsLoading(false);
                setShowSuccessMessage(true);
              } else if (status === 200) {
                showAlertFor3Seconds(response.data.message);
                setIsLoading(false);
                setShowSuccessMessage(false);
              } else {
                showAlertFor3Seconds('User Not Found');
                setIsLoading(false);
                setShowSuccessMessage(false);
              }
            });
          }
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };
  const captureImagePermission = async () => {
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

          if (source === '' || source === undefined || source === null) {
            alert('Please Capture the Image');
          } else {
            getDateAndTimeVallidations();
            setIsLoading(true);
            Api.post('api/v1/user/get/user/face/details', {
              image: source,
              imageType: response.assets[0].type,
            }).then(response => {
              const data = response.data.userData;
              setUserId(data?.employeeId?._id);
              setUserDetails(data);
              if (data) {
                setIsLoading(true);
                Api.get('api/v1/user/permission/check/permission', {
                  params: {
                    userId: data.employeeId._id,
                  },
                }).then(res => {
                  const permissionData = res.data.userPermissionData;
                  setIsLoading(false);
                  if (permissionData.length === 0) {
                    setPermissionModal(true);
                    getDateAndTimeVallidations();
                  } else {
                    showAlertFor3Seconds(res?.data?.message);
                    setShowSuccessMessage(true);
                  }
                });
              } else {
                showAlertFor3Seconds(response?.data?.message);
                setIsLoading(false);
                setShowSuccessMessage(false);
              }
            });
          }
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };
  const captureImageLeave = async () => {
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

          if (source === '' || source === undefined || source === null) {
            alert('Please Capture the Image');
          } else {
            setIsLoading(true);
            Api.post('api/v1/user/get/user/face/details', {
              image: source,
              imageType: response.assets[0].type,
            }).then(response => {
              const data = response.data.userData;
              setUserId(data?.employeeId?._id);
              setUserDetails(data);
              if (data) {
                setIsLoading(false);
                setLeaveModal(true);
                getDateAndTimeVallidations();
              } else {
                showAlertFor3Seconds(response?.data?.message);
                setIsLoading(false);
                setShowSuccessMessage(false);
              }
            });
          }
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  //Out Time
  const showOutTimePicker = () => {
    setOutTimePickerVisibility(true);
  };

  const hideOutTimePicker = () => {
    setOutTimePickerVisibility(false);
  };

  const handleOutTimeConfirm = time => {
    let date = new Date();
    date = moment(time)
      .add(
        typeOfPermission === '1 Hour'
          ? 1
          : typeOfPermission === '2 Hours'
          ? 2
          : typeOfPermission === '3 Hours'
          ? 3
          : typeOfPermission === 'halfDay'
          ? 6
          : null,
        'hours',
      )
      .format('hh:mm A');
    setSelectedOutTime(time);
    hideOutTimePicker();
    setSelectedInTime(date);
  };

  //In Time
  const showInTimePicker = () => {
    setInTimePickerVisibility(true);
  };

  const hideInTimePicker = () => {
    setInTimePickerVisibility(false);
  };

  const showAlertFor3Seconds = message => {
    setResponseMessage(message);
    setShowResponseMessage(true);
    setImageUrl('');
    setImagePreview('');
    setTimeout(() => setShowResponseMessage(false), 3000);
  };
  const handleInTimeConfirm = time => {
    setSelectedInTime(time);
    hideInTimePicker();
  };
  //Date
  const showDatePicker = datePickerType => {
    if (datePickerType === 'fromDate') {
      setFromDatePickerVisibility(true);
      setToDatePickerVisibility(false);
    } else if (datePickerType === 'toDate') {
      setFromDatePickerVisibility(false);
      setToDatePickerVisibility(true);
    }
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  const hideFromDatePicker = () => {
    setFromDatePickerVisibility(false);
  };

  const hideToDatePicker = () => {
    setToDatePickerVisibility(false);
  };

  const handleFromDateConfirm = date => {
    setSelectedFromDate(date);
    hideFromDatePicker();
  };
  const handleToDateConfirm = date =>{
setSelectedToDate(date);
hideToDatePicker();
  }
  const showFromDatePicker = () => {
    setFromDatePickerVisibility(true);
  };
  const showToDatePicker =  () =>{
    setToDatePickerVisibility(true);
  }

  const handleDateConfirm = date => {
    setSelectedDate(date);
    hideDatePicker();
  };

  const closeModal = () => {
    setModalVisible(false);
    setIsLoading(false);
  };

  const submitPermission = (values, {resetForm}) => {
    const employeeName = userDetails.employeeId.name;

    const newDate = moment(values.selectedDate).tz('Asia/Kolkata').format('ll');
    setIsLoading(true);
    Api.post('api/v1/user/permission/create', {
      userId: userId,
      type:
        values.typeOfPermission === '1 Hour'
          ? '1'
          : values.typeOfPermission === '2 Hours'
          ? '2'
          : values.typeOfPermission === '3 Hours'
          ? '3'
          : values.typeOfPermission === 'halfDay'
          ? '6'
          : '',
      date: newDate,
      outTime: values.selectedOutTime,
      inTime: selectedInTime,
      reason: values.reason,
      floor: values.floor,
      section: values.section,
      approvedBy: values.approvedBy,
      empName: employeeName,
    }).then(res => {
      setIsLoading(false);
      showAlertFor3Seconds(res?.data?.message);
      setShowSuccessMessage(false);
      setPermissionModal(false);
      setModalVisible(false);
      setImageUrl('');
      setImagePreview('');
      resetForm({values: ''});
      setSelectedDate('');
      setSelectedOutTime('');
      setSelectedInTime('');
    });
  };
  const submitLeave = (values, {resetForm}) => {
    console.log('values.....', values);
    const employeeName = userDetails.employeeId.name;

    const fromDate = moment(selectedFromDate).tz('Asia/Kolkata').format('ll');
    const toDate = moment(selectedToDate).tz('Asia/Kolkata').format('ll');
    setIsLoading(true);
    Api.post('api/v1/user/leave/create', {
      userId: userId,
      date: fromDate,
      toDate: toDate,
      reason: values.reason,
      typeOfLeave: values.typeOfLeave,
      floor: values.floor,
      section: values.section,
      approvedBy: values.approvedBy,
      empName: employeeName,
    }).then(res => {
      setIsLoading(false);
      const status = res.status;
      if (status === 201) {
        showAlertFor3Seconds(res?.data?.message);
        setShowSuccessMessage(true);
      } else {
        showAlertFor3Seconds(res?.data?.message);
        setShowSuccessMessage(false);
      }
      setLeaveModal(false);
      setModalVisible(false);
      setImageUrl('');
      setImagePreview('');
      resetForm({values: ''});
      setSelectedDate('');
      setSelectedFromDate('')
      setSelectedToDate('');

    });
  };
  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {showResponseMessage ? (
            <Modal
              animationType="fade"
              transparent={true}
              visible={showResponseMessage}>
              <View style={styles.modalAlertMsgContainer}>
                <View style={styles.messageContent}>
                  <Text
                    style={
                      showSuccessMessage
                        ? styles.successText
                        : styles.errorMsgText
                    }>
                    {responseMessage}
                  </Text>
                </View>
              </View>
            </Modal>
          ) : null}
          {imageUrl !== '' && (
            <View style={styles.imageholder}>
              <TouchableOpacity>
                <Image source={imagePreview} style={styles.uploadImageStyle} />
              </TouchableOpacity>
            </View>
          )}
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <TouchableHighlight
              style={[styles.buttonContainer, styles.button]}
              onPress={() => captureImageAttendance()}>
              <Text style={styles.permissionButtonText}>Create Attendance</Text>
            </TouchableHighlight>
            <TouchableOpacity
              style={styles.permissionButton}
              onPress={() => {
                captureImagePermission();
                closeModal();
              }}>
              <Text style={styles.permissionButtonText}>Permissions</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.leaveButton}
              onPress={() => {
                captureImageLeave();
                closeModal();
              }}>
              <Text style={styles.leaveButtonText}>Leave</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      <Modal
        animationType="fade"
        transparent={true}
        visible={permissionModal}
        onRequestClose={() => setPermissionModal(false)}>
        <Formik
          initialValues={{
            user: userDetails?.employeeId?.name
              ? userDetails?.employeeId?.name
              : '',
            selectedDate: selectedDate || null,
            typeOfPermission: '',
            reason: '',
            typeOfFloor: '',
            section: '',
            selectedOutTime: selectedOutTime ? selectedOutTime : '',
            selectedInTime: '',
            approvedBy: '',
          }}
          validationSchema={permissionErrorSchema}
          onSubmit={(values, {resetForm}) => {
            submitPermission(values, {resetForm});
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
            <View style={styles.modalContainer}>
              <ScrollView style={styles.scrollView}>
                <View style={styles.iconMainStyle}>
                  <View style={styles.filterCenterTextView}>
                    <Text style={styles.filterCenterText}>
                      Create Permission
                    </Text>
                  </View>
                  <CancelIcon
                    name="x-circle"
                    size={30}
                    style={styles.iconStyle}
                    onPress={() => {
                      setPermissionModal(false);
                      setIsLoading(false);
                      setSelectedDate('');
                      setImagePreview('');
                      setImageUrl('');
                      setSelectedInTime('');
                      setSelectedOutTime('');
                    }}
                  />
                </View>
                <View style={{width: '100%', marginTop: 10}}>
                  <Text style={styles.label}>User</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyleDis}
                      placeholder="user"
                      name="user"
                      value={values.user}
                      editable={false}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.user}
                    style={styles.errorText}>
                    {touched.user && errors.user}
                  </HelperText>

                  <Text style={styles.label}>Date</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showDatePicker}>
                      <IconCalendar name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !selectedDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          selectedDate
                            ? moment(selectedDate).format('DD MMM YYYY')
                            : 'Select Date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleDateConfirm}
                        onCancel={hideDatePicker}
                        value={(values.selectedDate = selectedDate)}
                        minimumDate={Date.now()}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!selectedDate ? errors.selectedDate : null}
                    style={styles.errorText}>
                    {touched.selectedDate && errors.selectedDate}
                  </HelperText>

                  <Text style={styles.label}>Type Of Permission</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select Types',
                        value: null,
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={[
                        {
                          label: '1 Hour',
                          value: '1 Hour',
                        },
                        {
                          label: '2 Hours',
                          value: '2 Hours',
                        },
                        {
                          label: '3 Hours',
                          value: '3 Hours',
                        },
                        {
                          label: 'Half Day',
                          value: '6 Hours',
                        },
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('typeOfPermission', itemValue);
                        setTypeOfPermission(itemValue);
                        const parsedItemValue = parseFloat(itemValue);
                        const inTime = moment(selectedOutTime, 'h:mm A')
                          .add(parsedItemValue, 'hours')
                          .format('hh:mm A');
                        setSelectedInTime(inTime);
                      }}
                      name="typeOfPermission"
                      useNativeAndroidPickerStyle={true}
                      value={values.typeOfPermission}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.typeOfPermission}
                    style={styles.errorText}>
                    {touched.typeOfPermission && errors.typeOfPermission}
                  </HelperText>
                  <Text style={styles.label}>Reason</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Reason"
                      name="reason"
                      onChangeText={handleChange('reason')}
                      onBlur={handleBlur('reason')}
                      value={values.reason}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.reason}
                    style={styles.errorText}>
                    {touched.reason && errors.reason}
                  </HelperText>

                  <Text style={styles.label}>Floor</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select Floor',
                        value: null,
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={[
                        {
                          label: 'Ground Floor',
                          value: '0',
                        },
                        {
                          label: 'First Floor',
                          value: '1',
                        },
                        {
                          label: 'Second Floor',
                          value: '2',
                        },
                        {
                          label: 'Third Floor',
                          value: '3',
                        },
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('typeOfFloor', itemValue);
                        setTypeOfFloor(itemValue);
                      }}
                      name="typeOfFloor"
                      useNativeAndroidPickerStyle={true}
                      value={values.typeOfFloor}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.typeOfFloor}
                    style={styles.errorText}>
                    {touched.typeOfFloor && errors.typeOfFloor}
                  </HelperText>

                  <Text style={styles.label}>Section</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Section"
                      name="section"
                      onChangeText={handleChange('section')}
                      onBlur={handleBlur('section')}
                      value={values.section}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.section}
                    style={styles.errorText}>
                    {touched.section && errors.section}
                  </HelperText>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}></View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}>
                    <View style={styles.timeInputSelectStyle}>
                      <Text style={styles.label}>Out Time</Text>
                      <TouchableOpacity
                        style={styles.timeInputStyle}
                        disabled
                        onPress={showOutTimePicker}>
                        <IconCalendar
                          name="clock-o"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={{paddingLeft: 5, color: 'gray', fontSize: 15}}>
                          {selectedOutTime ? selectedOutTime : 'Out Time'}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isOutTimePickerVisible}
                          mode="time"
                          onConfirm={handleOutTimeConfirm}
                          onCancel={hideOutTimePicker}
                          value={new Date()}
                        />
                      </TouchableOpacity>
                    </View>

                    {/* <View style={styles.timeInputSelectStyle}>
                    <Text style={styles.label}>In Time</Text>
                      <TouchableOpacity
                        style={styles.timeInputStyle}
                        onPress={showInTimePicker}
                        disabled={true}>
                        <IconCalendar
                          name="clock-o"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={{paddingLeft: 5, color: 'gray', fontSize: 15}}>
                          {` ${selectedInTime ? selectedInTime : 'In Time'}`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isInTimePickerVisible}
                          mode="time"
                          onConfirm={handleInTimeConfirm}
                          onCancel={hideInTimePicker}
                          value={(values.selectedInTime = selectedInTime)}
                        />
                      </TouchableOpacity>
                    </View> */}
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      width: '95%',
                      marginLeft: 10,
                    }}>
                    <HelperText
                      type="error"
                      visible={!selectedOutTime ? errors.selectedOutTime : null}
                      style={styles.errorText}>
                      {touched.selectedOutTime && errors.selectedOutTime}
                    </HelperText>
                  </View>

                  <Text style={styles.label}>Approved By</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select Approved By',
                        value: null,
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={[
                        {
                          label: 'MD',
                          value: 'MD',
                        },
                        {
                          label: 'Aashish',
                          value: 'Aashish',
                        },
                        {
                          label: 'Anand',
                          value: 'Anand',
                        },
                        {
                          label: 'Arinanth',
                          value: 'Arinanth',
                        },
                        {
                          label: 'Sanjay',
                          value: 'Sanjay',
                        },
                        {
                          label: 'Others',
                          value: 'Others',
                        },
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('approvedBy', itemValue);
                      }}
                      name="approvedBy"
                      useNativeAndroidPickerStyle={true}
                      value={values.approvedBy}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.approvedBy}
                    style={styles.errorText}>
                    {touched.approvedBy && errors.approvedBy}
                  </HelperText>
                  <View style={styles.modalContent}>
                    <TouchableOpacity
                      style={styles.applyBtn}
                      onPress={handleSubmit}>
                      <Text style={styles.applyText}>Create</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </ScrollView>
            </View>
          )}
        </Formik>
      </Modal>
      <Modal
        animationType="fade"
        transparent={true}
        visible={leaveModal}
        onRequestClose={() => setLeaveModal(false)}>
        <Formik
          initialValues={{
            user: userDetails?.employeeId?.name
              ? userDetails?.employeeId?.name
              : '',
            selectedFromDate: '',
            selectedToDate: '',
            typeOfLeave: '',
            reason: '',
            typeOfFloor: '',
            section: '',
            approvedBy: '',
          }}
          validationSchema={leaveErrorSchema}
          onSubmit={(values, {resetForm}) => {
            submitLeave(values, {resetForm});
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
            <View style={styles.modalContainer}>
              <ScrollView
                style={styles.scrollView}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => {
                      setRefreshing(true);
                      setSelectedFromDate('');
                      setSelectedToDate('');
                    }}
                    colors={['#0D59A9']}
                    progressBackgroundColor="#fff"
                  />
                }>
                <View style={styles.iconMainStyle}>
                  <View style={styles.filterCenterTextView}>
                    <Text style={styles.filterCenterText}>Create Leave</Text>
                  </View>
                  <CancelIcon
                    name="x-circle"
                    size={30}
                    style={styles.iconStyle}
                    onPress={() => {
                      setLeaveModal(false);
                      setIsLoading(false);
                      setImagePreview('');
                      setImageUrl('');
                      setSelectedDate('');
                    }}
                  />
                </View>
                <View style={{width: '100%', marginTop: 10}}>
                  <Text style={styles.label}>User</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyleDis}
                      placeholder="user"
                      name="user"
                      value={values.user}
                      editable={false}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.user}
                    style={styles.errorText}>
                    {touched.user && errors.user}
                  </HelperText>
                  <Text style={styles.label}>From Date</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showFromDatePicker}>
                      <IconCalendar name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !selectedFromDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          selectedFromDate
                            ? moment(selectedFromDate).format('DD MMM YYYY')
                            : 'Select From date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isFromDatePickerVisible}
                        mode="date"
                        onConfirm={handleFromDateConfirm}
                        onCancel={hideFromDatePicker}
                        value={(values.selectedFromDate = selectedFromDate)}
                        maximumDate={new Date()}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!selectedFromDate ? errors.selectedFromDate : null}
                    style={styles.errorText}>
                    {touched.selectedFromDate && errors.selectedFromDate}
                  </HelperText>

                  <Text style={styles.label}>To Date</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showToDatePicker}>
                      <IconCalendar name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !selectedToDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          selectedToDate
                            ? moment(selectedToDate).format('DD MMM YYYY')
                            : 'Select From date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isToDatePickerVisible}
                        mode="date"
                        onConfirm={handleToDateConfirm}
                        onCancel={hideToDatePicker}
                        value={(values.selectedToDate = selectedToDate)}
                       
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!selectedToDate ? errors.selectedToDate : null}
                    style={styles.errorText}>
                    {touched.selectedToDate && errors.selectedToDate}
                  </HelperText>

                  <Text style={styles.label}>Type Of Leave</Text>
                  <View style={styles.pickerSelectView}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Type of Leave"
                      name="typeOfLeave"
                      onChangeText={handleChange('typeOfLeave')}
                      onBlur={handleBlur('typeOfLeave')}
                      value={values.typeOfLeave}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.typeOfLeave}
                    style={styles.errorText}>
                    {touched.typeOfLeave && errors.typeOfLeave}
                  </HelperText>
                  <Text style={styles.label}>Reason</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Reason"
                      name="reason"
                      onChangeText={handleChange('reason')}
                      onBlur={handleBlur('reason')}
                      value={values.reason}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.reason}
                    style={styles.errorText}>
                    {touched.reason && errors.reason}
                  </HelperText>

                  <Text style={styles.label}>Floor</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select Floor',
                        value: null,
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={[
                        {
                          label: 'Ground Floor',
                          value: '0',
                        },
                        {
                          label: 'First Floor',
                          value: '1',
                        },
                        {
                          label: 'Second Floor',
                          value: '2',
                        },
                        {
                          label: 'Third Floor',
                          value: '3',
                        },
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('typeOfFloor', itemValue);
                        setTypeOfFloor(itemValue);
                      }}
                      name="typeOfFloor"
                      useNativeAndroidPickerStyle={true}
                      value={values.typeOfFloor}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.typeOfFloor}
                    style={styles.errorText}>
                    {touched.typeOfFloor && errors.typeOfFloor}
                  </HelperText>

                  <Text style={styles.label}>Section</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Section"
                      name="section"
                      onChangeText={handleChange('section')}
                      onBlur={handleBlur('section')}
                      value={values.section}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.section}
                    style={styles.errorText}>
                    {touched.section && errors.section}
                  </HelperText>

                  <Text style={styles.label}>Approved By</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select Approved By',
                        value: null,
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={[
                        {
                          label: 'MD',
                          value: 'MD',
                        },
                        {
                          label: 'Aashish',
                          value: 'Aashish',
                        },
                        {
                          label: 'Anand',
                          value: 'Anand',
                        },
                        {
                          label: 'Arinanth',
                          value: 'Arinanth',
                        },
                        {
                          label: 'Sanjay',
                          value: 'Sanjay',
                        },
                        {
                          label: 'Others',
                          value: 'Others',
                        },
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('approvedBy', itemValue);
                      }}
                      name="approvedBy"
                      useNativeAndroidPickerStyle={true}
                      value={values.approvedBy}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.approvedBy}
                    style={styles.errorText}>
                    {touched.approvedBy && errors.approvedBy}
                  </HelperText>
                  <View style={styles.modalContent}>
                    <TouchableOpacity
                      style={styles.applyBtn}
                      onPress={handleSubmit}>
                      <Text style={styles.applyText}>Create</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </ScrollView>
            </View>
          )}
        </Formik>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#337ab7',
    width: 300,
    marginTop: 5,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
  },
  modalAlertMsgContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  messageContent: {
    opacity: 0.9,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    borderRadius: 5,
    width: '80%',
    height: '30%',
  },
  messageText: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
  },
  successText: {
    color: 'green',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20,
  },
  errorMsgText: {
    color: 'red',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20,
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
  },
  container: {
    justifyContent: 'center',
    width: '100%',
    flex: 1,
  },
  text: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
  mainView: {
    flex: 1,
    justifyContent: 'center',
  },
  SectionStyle: {
    width: '100%',
    paddingTop: 3,
    paddingBottom: 0,
  },
  timeInputSelectStyle: {
    width: '100%',
    marginTop: 3,
  },
  filterCenterTextView: {
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    paddingLeft: 20,
  },
  filterCenterText: {
    fontSize: 18,
    fontWeight: 'bold',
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
  iconMainStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    borderBottomWidth: 0.5,
    borderBottomColor: 'gray',
    padding: 10,
    paddingTop: 0,
  },
  modalContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  pickerSelectView: {
    width: '100%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  applyBtn: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    margin: 10,
  },
  applyText: {color: 'white', fontSize: 15, fontWeight: 'bold'},
  centeredView: {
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
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  timeInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    flexDirection: 'row',
    padding: 10,
  },
  buttonContainer: {
    marginTop: 10,
    height: 45,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    width: 250,
    borderRadius: 30,
  },
  button: {
    backgroundColor: '#0D59A9',
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
  },
  modalView: {
    width: 360,
    height: 675,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingTop: 10,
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
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
  },
  permissionButton: {
    marginTop: 10,
    height: 45,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 250,
    borderRadius: 30,
    backgroundColor: '#0D59A9',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 0,
    paddingTop: 0,
    paddingBottom: 5,
  },
  permissionButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  leaveButton: {
    marginTop: 40,
    height: 45,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 250,
    borderRadius: 30,
    backgroundColor: '#d32f2f',
  },
  leaveButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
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
  imageholder: {
    borderColor: 'grey',
    width: '100%',
    height: 250,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 30,
  },
  uploadImageStyle: {
    width: 280,
    height: '100%',
    borderRadius: 10,
    marginTop: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  scrollView: {
    width: '90%',
    maxHeight: '95%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
  },
});
