import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TextInput,
  RefreshControl,
  PermissionsAndroid,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment-timezone';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText} from 'react-native-paper';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Ionicons';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {Dropdown} from 'react-native-element-dropdown';
import axios from 'axios';

export default function EditAttendance(props) {
  const [attendanceDetails, setAttendanceDetails] = useState(
    props?.route?.params?.attendanceDetails,
  );
  const [openModal, setOpenModal] = useState(false);
  const [selectedOutTime, setSelectedOutTime] = useState();
  const [isOutTimePickerVisible, setOutTimePickerVisibility] = useState(false);
  const [selectedInTime, setSelectedInTime] = useState();
  const [isInTimePickerVisible, setInTimePickerVisibility] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [permissionData, setPermissionData] = useState([]);
  const [typeOfPermission, setTypeOfPermission] = useState();
  const [statusModal, setStatusModal] = useState(false);
  const [statusDetail, setStatusDetail] = useState('');
  const [statusChange, setStatusChange] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([]);
  const [userData, setUserData] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userId, setUserId] = useState();
  const [userDetails, setUserDetails] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  const [showResponseMessage, setShowResponseMessage] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  const header = ['Date', 'Name', 'Out Time', 'In Time', 'Types'];

  const isFocused = useIsFocused();

  const permissionHrsData = [
    {label: '1 Hour', value: '1 Hour'},
    {label: '2 Hours', value: '2 Hours'},
    {label: '3 Hours', value: '3 Hours'},
    {label: 'Half Day', value: '6 Hours'},
  ];
  const floorData = [
    {label: 'Ground Floor', value: '0'},
    {label: 'First Floor', value: '1'},
    {label: 'Second Floor', value: '2'},
    {label: 'Third Floor', value: '3'},
  ];
  const authoritiesData = [
    {label: 'MD', value: 'MD'},
    {label: 'Aashish', value: 'Aashish'},
    {label: 'Anand', value: 'Anand'},
    {label: 'Arinanth', value: 'Arinanth'},
    {label: 'Sanjay', value: 'Sanjay'},
    {label: 'Others', value: 'Others'},
  ];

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
    approvedBy: yup
      .string()
      .typeError('Approved by is required')
      .required('Approved by is required'),
  });

  //Out Time
  const showOutTimePicker = () => {
    setOutTimePickerVisibility(true);
  };

  const hideOutTimePicker = () => {
    setOutTimePickerVisibility(false);
  };

  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`).then(res => {
      const employeeData = res?.data?.userData;
      setData(employeeData);
    });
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

  const handleInTimeConfirm = time => {
    setSelectedInTime(time);
    hideInTimePicker();
  };

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setSelectedDate(date);
    hideDatePicker();
  };

  const getSingleEmployeeDetails = userId => {
    Api.get(`/api/v1/user/employee/${userId}`).then(res => {
      const data = res?.data?.userData;
      setUserData(data);
    });
  };



  const getUserPermission = () => {
    Api.get('api/v1/user/permission/check/today/permission').then(res => {
      const data = res?.data?.userPermissionData;
      setPermissionData(data);
      setRefreshing(false);
    });
  };

  let permissionDetails = permissionData?.map(list => {
    return [
      moment(list?.date).format('DD MMM YYYY'),
      list?.userId?.name,
      list?.outTime,
      list?.inTime ? list?.inTime : '-',
      list?.type === '1'
        ? '1 Hour'
        : list?.type === '2'
        ? '2 Hours'
        : list?.type === '3'
        ? '3 Hours'
        : list?.type === '6'
        ? 'Half Day'
        : '',
    ];
  });
  const noPermissionContent = [['No Permissions To Display...!']];



  useEffect(() => {
    async function fetchData() {
      try {
        const value = await AsyncStorage.getItem('dataAccess');
        if (value !== null) {
          // The value previously saved in AsyncStorage as a string
          const dataAccess = JSON.parse(value);
          // Do something with the retrieved dataAccess object
          setDataAccess(dataAccess);
        }

        const userRole = await AsyncStorage.getItem('role');
        setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
    if (isFocused) {
      getUserPermission();
      getUserEmployee();
    }
  }, [isFocused, showSuccessMessage]);

  const getDateAndTimeVallidations = () => {
    const getCurrentDate = () => {
      const currentDate = new Date();
      const year = currentDate.getFullYear();
      const month = String(currentDate.getMonth() + 1).padStart(2, '0');
      const day = String(currentDate.getDate()).padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;
      return formattedDate;
    };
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
    setSelectedOutTime(getCurrentTime());
  };

  const showAlertFor3Seconds = message => {
    setResponseMessage(message);
    setShowResponseMessage(true);
    setImageUrl('');
    setImagePreview('');
    setTimeout(() => setShowResponseMessage(false), 2000);
  };

  const employeePermission = async () => {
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
        } 
        else {
            getDateAndTimeVallidations();
            setIsLoading(true);
            axios.post('https://n4sx1po7si.execute-api.ap-south-1.amazonaws.com/dev/api/v1/user/get/user/face/details', {
              image: response.assets[0].base64,
              imageType: 'image/jpeg',
            }).then(response => {
              const data = response.data.userData;
              setUserId(data?.employeeId?._id);
              setUserDetails(data);
              if (data) {
                axios.get('https://n4sx1po7si.execute-api.ap-south-1.amazonaws.com/dev/api/v1/user/permission/check/permission', {
                  params: {
                    userId: data.employeeId._id,
                  },
                }).then(res => {
                  const permissionData = res.data.userPermissionData;
                  setIsLoading(false);
                  if (permissionData.length === 0) {
                    setOpenModal(true);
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
        
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  const submitPermission = (values, {resetForm}) => {
    const employeeName = userDetails.employeeId.name;

    const newDate = moment(values.selectedDate).tz('Asia/Kolkata').format('ll');
    setIsLoading(true);
    Api.post('/api/v1/user/permission/create', {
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
      setOpenModal(false);
      setImageUrl('');
      setImagePreview('');
      resetForm({values: ''});
      setSelectedDate('');
      setSelectedOutTime('');
      setSelectedInTime('');
      getUserPermission();
      getUserEmployee();
    });
  };

  return (
    <View style={styles.mainView}>
      {userRole === 'super_admin' || dataAccess[0]?.attendanceCreate ? (
        <View style={styles.editSectionStyle}>
          <TouchableOpacity
            // onPress={() => setOpenModal(true)} 
            onPress={() => employeePermission()}
            style={styles.editButton}>
            <Text style={styles.createButtonText}>Create</Text>
          </TouchableOpacity>
        </View>
      ) : null}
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
      {userRole === 'super_admin' || dataAccess[0]?.attendanceView ? (
        <View style={styles.tableViewContent}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => {
                  setRefreshing(true);
                  getUserPermission();
                }}
              />
            }>
            <Table borderStyle={{borderWidth: 1, borderColor: 'black'}}>
              <Row
                data={header}
                style={{backgroundColor: '#0D59A9'}}
                height={40}
                flexArr={[1, 1, 1, 1, 1, 1]}
                textStyle={{
                  textAlign: 'center',
                  fontSize: 12,
                  color: '#fff',
                  fontWeight: 'bold',
                }}
              />
              <TableWrapper
                style={{
                  flexDirection: 'row',
                }}>
                <Rows
                  data={
                    permissionDetails?.length > 0
                      ? permissionDetails
                      : noPermissionContent
                  }
                  flexArr={[1, 1, 1, 1, 1, 1]}
                  textStyle={{
                    textAlign: 'center',
                    fontSize: 11,
                    height: 40,
                    textAlignVertical: 'center',
                  }}
                />
              </TableWrapper>
            </Table>
          </ScrollView>
        </View>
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
        <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => {
          setOpenModal(false);
        }}>
        <Formik
          initialValues={{
            user: userDetails?.employeeId?.name
              ? userDetails?.employeeId?.name
              : '',
            selectedDate: '',
            typeOfPermission: '',
            reason: '',
            typeOfFloor: '',
            section: '',
            selectedOutTime: '',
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
                  <Icon
                    name="close"
                    size={30}
                    style={styles.iconStyle}
                    onPress={() => {
                      setOpenModal(false);
                      setSelectedDate('');
                      setSelectedInTime('');
                      setSelectedOutTime('');
                    }}
                  />
                </View>
                <View style={{width: '100%', marginTop: 8}}>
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
                    <Dropdown
                      style={styles.button1}
                      dropdownPosition="auto"
                      placeholderStyle={styles.placeholderStyle1}
                      selectedTextStyle={styles.selectedTextStyle1}
                      itemTextStyle={styles.styleText}
                      inputSearchStyle={styles.inputSearchStyle}
                      containerStyle={styles.containerStyle}
                      iconStyle={styles.iconStyle1}
                      data={permissionHrsData}
                      search
                      labelField="label"
                      valueField="value"
                      maxHeight={300}
                      placeholder="Select Permission.."
                      searchPlaceholder="Search..."
                      value={values.typeOfPermission}
                      onChange={e => {
                        setFieldValue('typeOfPermission', e.value);
                      }}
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
                    <Dropdown
                      style={styles.button1}
                      dropdownPosition="auto"
                      placeholderStyle={styles.placeholderStyle1}
                      selectedTextStyle={styles.selectedTextStyle1}
                      itemTextStyle={styles.styleText}
                      inputSearchStyle={styles.inputSearchStyle}
                      containerStyle={styles.containerStyle}
                      iconStyle={styles.iconStyle1}
                      data={floorData}
                      search
                      labelField="label"
                      valueField="value"
                      maxHeight={300}
                      placeholder="Select Floor.."
                      searchPlaceholder="Search..."
                      value={values.typeOfFloor}
                      onChange={e => {
                        setFieldValue('typeOfFloor', e.value);
                      }}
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
                  <Text style={styles.label}>Out Time</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.timeInputStyle}
                      disabled
                      onPress={showOutTimePicker}>
                      <IconCalendar name="clock-o" size={22} color="#0D59A9" />
                      <Text
                        style={{paddingLeft: 5, color: 'gray', fontSize: 15}}>
                        {selectedOutTime ? selectedOutTime : 'Out Time'}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isOutTimePickerVisible}
                        mode="time"
                        onConfirm={handleOutTimeConfirm}
                        onCancel={hideOutTimePicker}
                        value={(values.selectedOutTime = new Date())}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!selectedOutTime ? errors.selectedOutTime : null}
                    style={styles.errorText}>
                    {touched.selectedOutTime && errors.selectedOutTime}
                  </HelperText>
                  <Text style={styles.label}>Approved By</Text>
                  <View style={styles.pickerSelectView}>
                    <Dropdown
                      style={styles.button1}
                      dropdownPosition="auto"
                      placeholderStyle={styles.placeholderStyle1}
                      selectedTextStyle={styles.selectedTextStyle1}
                      itemTextStyle={styles.styleText}
                      inputSearchStyle={styles.inputSearchStyle}
                      containerStyle={styles.containerStyle}
                      iconStyle={styles.iconStyle1}
                      data={authoritiesData}
                      search
                      labelField="label"
                      valueField="value"
                      maxHeight={300}
                      placeholder="Select Approved By.."
                      searchPlaceholder="Search..."
                      value={values.approvedBy}
                      onChange={e => {
                        setFieldValue('approvedBy', e.value);
                      }}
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
     

      {/* <Modal
        animationType="slide"
        transparent={true}
        visible={statusModal}
        onRequestClose={() => setStatusModal(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text
              style={{
                width: '100%',
                fontWeight: '500',
                fontSize: 15,
                paddingLeft: 15,
                color: '#0D59A9',
              }}>
              Status
            </Text>
            <View
              style={
                userRole === 'admin'
                  ? styles.adminPickerSelectView
                  : styles.pickerSelectView
              }>
              <RNPickerSelect
                placeholder={{label: 'Pending', value: 'Pending'}}
                style={{placeholder: {color: 'black'}}}
                items={[
                  {label: 'Approved', value: 'Approved'},
                  {label: 'Reject', value: 'Reject'},
                  {label: 'Cancelled', value: 'Cancelled'},
                ]}
                onValueChange={(itemValue, itemIndex) => {
                  setStatusChange(itemValue);
                }}
                name="status"
                value={statusChange ? statusChange : statusDetail.status}
                useNativeAndroidPickerStyle={true}
                disabled={userRole === 'admin' ? true : false}
              />
            </View>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: statusChange ? '#0D59A9' : 'gray',
                  borderRadius: 10,
                  margin: 30,
                  marginLeft: 10,
                  marginBottom: 0,
                }}
                onPress={() => onStatusUpdate()}
                disabled={statusChange ? false : true}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Update</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal> */}
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
  },
  editSectionStyle: {
    width: '100%',
    borderRadius: 5,
    padding: 20,
    paddingBottom: 10,
  },
  button1: {
    borderRadius: 5,
    paddingLeft: 10,
    color: 'gray',
    width: '100%',
    height: '100%',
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
  userView: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 0,
  },
  timeInputSelectStyle: {
    width: '48%',
    marginTop: 3,
  },
  inputSearchStyle: {
    height: 45,
    fontSize: 16,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 0,
    color: '#0D59A9',
  },
  modalContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 20,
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
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 0,
    paddingTop: 0,
    paddingBottom: 5,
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
  adminPickerSelectView: {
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
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  iconStyle1: {
    width: 20,
    height: 20,
    marginRight: 15,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  tableViewContent: {padding: 20, paddingTop: 10},
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  modalView: {
    width: '90%',
    height: '90%',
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
  iconMainStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    borderBottomWidth: 0.5,
    borderBottomColor: 'gray',
    padding: 10,
    paddingTop: 0,
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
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
  SectionStyle: {
    width: '100%',
    paddingTop: 1,
    paddingBottom: 0,
  },
  UserSectionStyle: {
    width: '100%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  inTimeInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    backgroundColor: '#dcdcdc',
  },
  timeInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    flexDirection: 'row',
    padding: 10,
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
  containerStyle: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
  },
});
