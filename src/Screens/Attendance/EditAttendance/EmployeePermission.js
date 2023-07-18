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
import moment from 'moment-timezone';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText} from 'react-native-paper';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  const [employeeData, setEmployeeData] = useState([]);
  const [typeOfPermission, setTypeOfPermission] = useState();
  const [selectedStatus, setSelectedStatus] = useState();
  const [role, setRole] = useState('');
  const [statusModal, setStatusModal] = useState(false);
  const [statusDetail, setStatusDetail] = useState('');
  const [statusChange, setStatusChange] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const header = ['Date', 'Name', 'Out Time', 'In Time', 'Types', 'Status'];

  const isFocused = useIsFocused();

  const errorHandlingSchema = yup.object().shape({
    user: yup
      .string()
      .typeError('User is required')
      .required('User is required'),
    selectedDate: yup.string().required('Date is required'),
    typeOfPermission: yup
      .string()
      .typeError('Type Of Permission is required')
      .required('Type Of Permission is required'),
    selectedOutTime: yup.string().required('Out Time is required'),
    selectedInTime: yup.string().required('In Time is required'),
  });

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

  const submit = (values, {resetForm}) => {
    const empId = attendanceDetails.userId.empId;
    const empName = attendanceDetails.userId.name;
    const userId = attendanceDetails?.userId?._id;
    const newDate = moment(values.selectedDate).tz('Asia/Kolkata').format('ll');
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
      inTime: values.selectedInTime,
      status: values.status,
      empId: empId,
      empName: empName,
    }).then(res => {
      alert(res?.data?.message);
      resetForm({values: ''});
      setSelectedDate('');
      setSelectedOutTime('');
      setSelectedInTime('');
      setOpenModal(false);
      getUserPermission();
    });
  };

  const getUserPermission = () => {
    const userId = attendanceDetails?.userId?._id;
    Api.get(`/api/v1/user/permission/${userId}`).then(res => {
      const data = res?.data?.data;
      setPermissionData(data);
      setRefreshing(false);
    });
  };

  let permissionDetails = permissionData?.map(list => {
    return [
      moment(list?.date).format('DD MMM YYYY'),
      list?.userId?.name,
      moment(list?.outTime).format('hh:mm A'),
      list?.inTime,
      list?.type === '1'
        ? '1 Hour'
        : list?.type === '2'
        ? '2 Hours'
        : list?.type === '3'
        ? '3 Hours'
        : list?.type === '6'
        ? 'Half Day'
        : '',
      <View style={{alignItems: 'center'}}>
        <Text
          onPress={() => {
            setStatusModal(true);
            setStatusDetail(list);
          }}
          style={{fontSize: 11, color: '#0000FF'}}>
          {list?.status}
        </Text>
      </View>,
    ];
  });
  const noPermissionContent = [['No Permissions To Display...!']];

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setRole(userRole);
  };

  const onStatusUpdate = values => {
    const userId = statusDetail.userId._id;
    const permissionId = statusDetail.id;
    const newDate = moment(statusDetail.date).tz('Asia/Kolkata').format('ll');
    const empId = attendanceDetails.userId.empId;
    const empName = attendanceDetails.userId.name;
    Api.put(`/api/v1/user/permission/${permissionId}`, {
      status: statusChange,
      type: statusDetail.type,
      inTime: statusDetail.inTime,
      outTime: statusDetail.outTime,
      date: newDate,
      userId: userId,
      empId: empId,
      empName: empName,
    }).then(res => {
      getUserPermission();
      setStatusModal(false);
      alert('Status Updated Successfully!!');
    });
  };

  useEffect(() => {
    if (isFocused) {
      getUserPermission();
      getUserRole();
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      <View style={styles.editSectionStyle}>
        <TouchableOpacity
          onPress={() => setOpenModal(true)}
          style={styles.editButton}>
          <Text style={styles.createButtonText}>Create</Text>
        </TouchableOpacity>
      </View>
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
      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <Formik
          initialValues={{
            user: attendanceDetails?.userId?.name
              ? attendanceDetails?.userId?.name
              : '',
            selectedDate: '',
            typeOfPermission: '',
            selectedOutTime: '',
            selectedInTime: '',
            status: 'Pending',
          }}
          validationSchema={errorHandlingSchema}
          onSubmit={(values, {resetForm}) => {
            submit(values, {resetForm});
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
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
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
                      setOpenModal(false);
                      setSelectedDate('');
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
                          value: 'halfDay',
                        },
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('typeOfPermission', itemValue);
                        setTypeOfPermission(itemValue);
                        setSelectedInTime('');
                        setSelectedOutTime('');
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

                  <Text style={styles.label}>Out Time</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showOutTimePicker}>
                      <IconCalendar name="clock-o" size={22} color="#0D59A9" />
                      <Text
                        style={
                          selectedOutTime
                            ? {paddingLeft: 10, color: 'black', fontSize: 15}
                            : {paddingLeft: 10, color: 'gray', fontSize: 15}
                        }>
                        {` ${
                          selectedOutTime
                            ? moment(selectedOutTime).format('hh:mm A')
                            : 'Select Out Time'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isOutTimePickerVisible}
                        mode="time"
                        onConfirm={handleOutTimeConfirm}
                        onCancel={hideOutTimePicker}
                        value={(values.selectedOutTime = selectedOutTime)}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!selectedOutTime ? errors.selectedOutTime : null}
                    style={styles.errorText}>
                    {touched.selectedOutTime && errors.selectedOutTime}
                  </HelperText>

                  <Text style={styles.label}>In Time</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inTimeInputStyle}
                      onPress={showInTimePicker}
                      disabled={true}>
                      <IconCalendar name="clock-o" size={22} color="#0D59A9" />
                      <Text
                        style={
                          selectedInTime
                            ? {paddingLeft: 10, color: 'black', fontSize: 15}
                            : {paddingLeft: 10, color: 'black', fontSize: 15}
                        }>
                        {` ${
                          selectedInTime ? selectedInTime : 'Select In Time'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isInTimePickerVisible}
                        mode="time"
                        onConfirm={handleInTimeConfirm}
                        onCancel={hideInTimePicker}
                        value={(values.selectedInTime = selectedInTime)}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!selectedInTime ? errors.selectedInTime : null}
                    style={styles.errorText}>
                    {touched.selectedInTime && errors.selectedInTime}
                  </HelperText>

                  <Text style={styles.label}>Status</Text>
                  <View
                    style={
                      role === 'admin'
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
                        setFieldValue('status', itemValue);
                        setSelectedStatus(itemValue);
                      }}
                      name="status"
                      value={values.status}
                      useNativeAndroidPickerStyle={true}
                      disabled={role === 'admin' ? true : false}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.status}
                    style={styles.errorText}>
                    {touched.status && errors.status}
                  </HelperText>

                  <View style={styles.modalContent}>
                    <TouchableOpacity
                      style={styles.applyBtn}
                      onPress={handleSubmit}>
                      <Text style={styles.applyText}>Create</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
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
                role === 'admin'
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
                disabled={role === 'admin' ? true : false}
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
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  modalContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 20,
  },
  applyBtn: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  applyText: {color: 'white', fontSize: 15, fontWeight: 'bold'},
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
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
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  tableViewContent: {padding: 20, paddingTop: 0},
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
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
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
