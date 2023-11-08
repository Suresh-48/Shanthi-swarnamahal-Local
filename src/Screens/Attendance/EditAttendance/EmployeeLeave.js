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
} from 'react-native';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import Api from '../../../Api';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import {useIsFocused} from '@react-navigation/native';
import CancelIcon from 'react-native-vector-icons/Feather';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EmployeeLeave(props) {
  const [attendanceDetails, setAttendanceDetails] = useState(
    props?.route?.params?.attendanceDetails,
  );
  const [employeeData, setEmployeeData] = useState([]);
  const [leaveModal, setLeaveModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [userDetails, setUserDetails] = useState(null);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [userLeaveDetails, setUserLeaveDetails] = useState([]);
  const [statusModal, setStatusModal] = useState(false);
  const [statusDetail, setStatusDetail] = useState('');
  const [statusChange, setStatusChange] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([]);
  const [userData, setUserData] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [userRole, setUserRole] = useState('');

  const header = ['Date', 'Name', 'Type Of Leave', 'Approved By', 'Reason'];

  const isFocused = useIsFocused();

  const leaveErrorSchema = yup.object().shape({
    user: yup
      .string()
      .typeError('User is required')
      .required('User is required'),
    typeOfLeave: yup.string().required('Type of leave is required'),
    selectedDate: yup.string().required('Date is required'),
    reason: yup.string().required('Reason is required'),
    typeOfFloor: yup
      .string()
      .typeError('Type of Floor is required')
      .required('Type of Floor is required'),
    section: yup.string().required('Section is required'),
    approvedBy: yup
      .string()
      .typeError('Approved By is required')
      .required('Approved By is required'),
  });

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

  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`).then(res => {
      const employeeData = res?.data?.userData;
      setData(employeeData);
    });
  };

  const submitLeave = (values, {resetForm}) => {
    const empId = userData?.id;
    const empName = userData?.name;
    const newDate = moment(values.selectedDate).tz('Asia/Kolkata').format('ll');
    Api.post('api/v1/user/leave/create', {
      userId: empId,
      typeOfLeave: values.typeOfLeave,
      date: newDate,
      reason: values.reason,
      status: values.status,
      section: values.section,
      typeOfLeave: values.typeOfLeave,
      empName: empName,
      approvedBy: values.approvedBy,
    }).then(res => {
      alert(res?.data?.message);
      resetForm({values: ''});
      setSelectedDate('');
      setLeaveModal(false);
      getUserLeveDetails();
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

  const getSingleEmployeeDetails = userId => {
    Api.get(`/api/v1/user/employee/${userId}`).then(res => {
      const data = res?.data?.userData;
      setUserData(data);
    });
  };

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
      getUserLeveDetails();
      getUserEmployee();
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      {userRole === 'super_admin' || dataAccess[0]?.attendanceCreate ? (
        <View style={styles.editSectionStyle}>
          <TouchableOpacity
            onPress={() => setLeaveModal(true)}
            style={styles.editButton}>
            <Text style={styles.createButtonText}>Create</Text>
          </TouchableOpacity>
        </View>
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
                    userLeaveData?.length > 0 ? userLeaveData : noLeaveContent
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
            user: '',
            selectedDate: '',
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
              <ScrollView style={styles.scrollView}>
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
                      getUserLeveDetails();
                    }}
                  />
                </View>
                <View style={{width: '100%', paddingTop: 10}}>
                  <Text style={styles.label}>Users</Text>
                  <View style={styles.UserSectionStyle}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select User',
                        value: null,
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={data?.map(list => ({
                        label: list?.name,
                        value: list?.id,
                      }))}
                      onValueChange={itemValue => {
                        setFieldValue('user', itemValue);
                        setUserData(itemValue);
                        getSingleEmployeeDetails(itemValue);
                      }}
                      name="user"
                      useNativeAndroidPickerStyle={true}
                      value={values.user}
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
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Update</Text>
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
    marginTop: 30,
  },
  applyBtn: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginBottom: 10,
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
  addressLabel: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    marginBottom: -5,
  },
  addressTextInput: {
    width: '100%',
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
});
