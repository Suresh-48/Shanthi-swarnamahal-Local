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
  const [selectedDate, setSelectedDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [userLeaveDetails, setUserLeaveDetails] = useState([]);
  const [role, setRole] = useState('');
  const [statusModal, setStatusModal] = useState(false);
  const [statusDetail, setStatusDetail] = useState('');
  const [statusChange, setStatusChange] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const header = ['Date', 'Name', 'Type Of Leave', 'Status', 'Reason'];

  const isFocused = useIsFocused();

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

  const errorHandlingSchema = yup.object().shape({
    typeOfLeave: yup.string().required('Type Of Leave is required'),
    reason: yup.string().required('Reason is required'),
    status: yup
      .string()
      .typeError('Status is required')
      .required('Status is required'),
    selectedDate: yup
      .string()
      .typeError('Date is required')
      .required('Date is required'),
  });

  const submitLeave = (values, {resetForm}) => {
    const userId = attendanceDetails?.userId?._id;
    const empId = attendanceDetails?.userId?.empId;
    const empName = attendanceDetails?.userId?.name;
    const newDate = moment(values.selectedDate).tz('Asia/Kolkata').format('ll');
    Api.post('api/v1/user/leave/create', {
      userId: userId,
      typeOfLeave: values.typeOfLeave,
      date: newDate,
      reason: values.reason,
      status: values.status,
      empId: empId,
      empName: empName,
    }).then(res => {
      alert(res?.data?.message);
      resetForm({values: ''});
      setSelectedDate('');
      setOpenModal(false);
      getUserLeveDetails();
    });
  };

  const getUserLeveDetails = () => {
    const userId = attendanceDetails?.userId?._id;
    Api.get(`/api/v1/user/leave/${userId}`).then(res => {
      const data = res?.data?.userData;
      setUserLeaveDetails(data);
      setRefreshing(false);
    });
  };

  let userLeaveData = userLeaveDetails?.map(list => {
    return [
      moment(list?.date).format('DD MMM YYYY'),
      list?.userId?.name,
      list?.typeOfLeave,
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

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setRole(userRole);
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
      getUserLeveDetails();
      setStatusModal(false);
      alert('Status Updated Successfully!!');
    });
  };

  useEffect(() => {
    if (isFocused) {
      getUserLeveDetails();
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
            typeOfLeave: '',
            selectedDate: '',
            reason: '',
            status: 'Pending',
          }}
          validationSchema={errorHandlingSchema}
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
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <View style={styles.iconMainStyle}>
                  <View style={styles.filterCenterTextView}>
                    <Text style={styles.filterCenterText}>Create Leave</Text>
                  </View>
                  <CancelIcon
                    name="x-circle"
                    size={30}
                    style={styles.iconStyle}
                    onPress={() => {
                      setOpenModal(false);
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

                  <Text style={styles.label}>Type Of Leave</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Type Of Leave"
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

                  <Text style={styles.addressLabel}>Reason</Text>
                  <View style={styles.SectionStyle}>
                    <Input
                      name="reason"
                      onChangeText={handleChange('reason')}
                      onBlur={handleBlur('reason')}
                      value={values.reason}
                      mode="outlined"
                      multiline
                      numberOfLines={5}
                      underlineColor="transparent"
                      style={styles.addressTextInput}
                      placeholder="Reason"
                      placeholderTextColor="gray"
                      theme={{
                        roundness: 5,
                        colors: 'black',
                      }}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.reason}
                    style={styles.errorText}>
                    {touched.reason && errors.reason}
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

                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Create</Text>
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
    paddingLeft: 20,
    color: '#0D59A9',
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
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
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
