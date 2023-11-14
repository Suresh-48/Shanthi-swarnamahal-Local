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
  ActivityIndicator,
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import Api from '../../../Api';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import {useIsFocused} from '@react-navigation/native';
import {TextInput as Input, HelperText} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {launchCamera} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import {Dropdown} from 'react-native-element-dropdown';

export default function EmployeeLeave(props) {
  const [attendanceDetails, setAttendanceDetails] = useState(
    props?.route?.params?.attendanceDetails,
  );
  const [leaveModal, setLeaveModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [userDetails, setUserDetails] = useState(null);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [userLeaveDetails, setUserLeaveDetails] = useState([]);
  const [statusModal, setStatusModal] = useState(false);
  const [statusDetail, setStatusDetail] = useState('');
  const [statusChange, setStatusChange] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([]);
  const [userData, setUserData] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  const [showResponseMessage, setShowResponseMessage] = useState(false);
  const [userId, setUserId] = useState();
  const [isFromDatePickerVisible, setFromDatePickerVisibility] =
    useState(false);
  const [selectedFromDate, setSelectedFromDate] = useState('');
  const [selectedToDate, setSelectedToDate] = useState('');
  const [isToDatePickerVisible, setToDatePickerVisibility] = useState(false);
  const [typeOfFloor, setTypeOfFloor] = useState(null);

  const header = ['Date', 'Name', 'Type', 'Approved By', 'Reason'];

  const isFocused = useIsFocused();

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
    {label: 'Arihanth', value: 'Arihanth'},
    {label: 'Sanjay', value: 'Sanjay'},
    {label: 'Others', value: 'Others'},
  ];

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
  const handleToDateConfirm = date => {
    setSelectedToDate(date);
    hideToDatePicker();
  };
  const showFromDatePicker = () => {
    setFromDatePickerVisibility(true);
  };
  const showToDatePicker = () => {
    setToDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setSelectedDate(date);
    hideDatePicker();
  };

  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`).then(res => {
      const employeeData = res?.data?.userData;
      setData(employeeData);
    });
  };

  const submitLeave = (values, {resetForm}) => {
    const employeeName = userDetails.employeeId.name;
    const fromDate = moment(selectedFromDate).tz('Asia/Kolkata').format('ll');
    const toDate = moment(selectedToDate).tz('Asia/Kolkata').format('ll');
    setIsLoading(true);
    Api.post('/api/v1/user/leave/create', {
      userId: userId,
      date: fromDate,
      toDate: toDate,
      reason: values.reason,
      typeOfLeave: values.typeOfLeave,
      floor: values.floor,
      section: values.section,
      approvedBy: values.approvedBy,
      empName: employeeName,
    })
      .then(res => {
        const status = res.status;
        if (status === 201) {
          setLeaveModal(false);
          setIsLoading(false);
          showAlertFor3Seconds(res?.data?.message);
          setShowSuccessMessage(true);
          resetForm({values: ''});
          setSelectedDate('');
          setSelectedFromDate('');
          setSelectedToDate('');
          getUserLeveDetails();
          getUserEmployee();
        } else {
          setLeaveModal(false);
          setIsLoading(false);
          showAlertFor3Seconds(res?.data?.message);
          setShowSuccessMessage(false);
          resetForm({values: ''});
          setSelectedDate('');
          setSelectedFromDate('');
          setSelectedToDate('');
          getUserLeveDetails();
          getUserEmployee();
        }
      })
      .catch(error => {
        console.error('API Error', error);
      });
  };
  const getUserLeveDetails = () => {
    Api.get(`/api/v1/user/leave/check/today/permission`).then(res => {
      const data = res?.data?.userLeaveData;
      setUserLeaveDetails(data);
      setRefreshing(false);
    });
  };

  let userLeaveData = userLeaveDetails?.map(list => {
    return [
      moment(list?.date).format('DD MMM YYYY'),
      list?.userId?.name,
      list?.typeOfLeave,
      list?.approvedBy,
      <View>
        <Text
          numberOfLines={2}
          style={{
            fontSize: 11,
            alignSelf: 'center',
          }}>
          {list?.reason}
        </Text>
      </View>,
    ];
  });

  const noLeaveContent = [['No Leaves To Display...!']];

  const onStatusUpdate = values => {
    const id = statusDetail.id;
    const userId = attendanceDetails?.userId?._id;
    const empId = attendanceDetails?.userId?.empId;
    const empName = attendanceDetails?.userId?.name;
    const newDate = moment(statusDetail.date).tz('Asia/Kolkata').format('ll');
    Api.put(`/api/v1/user/leave/${id}`, {
      status: statusChange,
      userId: userId,
      typeOfLeave: statusDetail.typeOfLeave,
      reason: statusDetail.reason,
      date: newDate,
      empId: empId,
      empName: empName,
    }).then(res => {
      setStatusModal(false);
      alert('Status Updated Successfully!!');
    });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const value = await AsyncStorage.getItem('dataAccess');
        if (value !== null) {
          const dataAccess = JSON.parse(value);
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
      getUserLeveDetails();
      getUserEmployee();
    }
  }, [isFocused, leaveModal]);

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
  };
  const showAlertFor3Seconds = message => {
    setResponseMessage(message);
    setShowResponseMessage(true);
    setTimeout(() => setShowResponseMessage(false), 2000);
  };

  const employeeImageLeave = async () => {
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
          getDateAndTimeVallidations();
          setIsLoading(true);
          axios
            .post(
              'https://n4sx1po7si.execute-api.ap-south-1.amazonaws.com/dev/api/v1/user/get/user/face/details',
              {
                image: response.assets[0].base64,
                imageType: 'image/jpeg',
              },
            )
            .then(response => {
              const data = response.data.userData;
              setUserId(data?.employeeId?._id);
              setUserDetails(data);
              if (data) {
                setLeaveModal(true);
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
  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={{flex: 1}}>
          {userRole === 'super_admin' || dataAccess[0]?.attendanceCreate ? (
            <View style={styles.editSectionStyle}>
              <TouchableOpacity
                onPress={() => employeeImageLeave()}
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
                      getUserLeveDetails();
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
                        userLeaveData?.length > 0
                          ? userLeaveData
                          : noLeaveContent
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
                        <Text style={styles.filterCenterText}>
                          Create Leave
                        </Text>
                      </View>
                      <Icon
                        name="close"
                        color="#900"
                        size={30}
                        style={styles.iconStyle}
                        onPress={() => {
                          setLeaveModal(false);
                          setIsLoading(false);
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
                          <IconCalendar
                            name="calendar-o"
                            size={22}
                            color="#0D59A9"
                          />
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
                          />
                        </TouchableOpacity>
                      </View>
                      <HelperText
                        type="error"
                        visible={
                          !selectedFromDate ? errors.selectedFromDate : null
                        }
                        style={styles.errorText}>
                        {touched.selectedFromDate && errors.selectedFromDate}
                      </HelperText>

                      <Text style={styles.label}>To Date</Text>
                      <View style={styles.SectionStyle}>
                        <TouchableOpacity
                          style={styles.inputStyle}
                          onPress={showToDatePicker}>
                          <IconCalendar
                            name="calendar"
                            size={22}
                            color="#0D59A9"
                          />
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
                          placeholder="Select Floor"
                          searchPlaceholder="Search..."
                          value={values.typeOfFloor}
                          onChange={e => {
                            setFieldValue('typeOfFloor', e.value);
                            setTypeOfFloor(e.value);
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
                          placeholder="Select Approved By"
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
          <Modal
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
                    placeholder={{
                      label: 'Pending',
                      value: 'Pending',
                    }}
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
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Update
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  editSectionStyle: {
    width: '100%',
    borderRadius: 5,
    padding: 20,
  },
  tableViewContent: {padding: 20, paddingTop: 0},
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
  button1: {
    borderRadius: 5,
    paddingLeft: 10,
    color: 'gray',
    width: '100%',
    height: '100%',
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 0,
    color: '#0D59A9',
  },
  SectionStyle: {
    width: '100%',
    paddingTop: 0,
    paddingBottom: 0,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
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
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 0,
    paddingTop: 0,
    paddingBottom: 5,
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
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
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
  iconMainStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    borderBottomWidth: 0.5,
    borderBottomColor: 'gray',
    padding: 10,
    paddingTop: 0,
  },
  scrollView: {
    width: '90%',
    maxHeight: '95%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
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
  iconStyle1: {
    width: 20,
    height: 20,
    marginRight: 15,
  },
});
