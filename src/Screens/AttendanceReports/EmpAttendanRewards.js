import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import IconUser from 'react-native-vector-icons/FontAwesome';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';

export default function EmployeeAttendanceRewards(props) {
    console.log("props.....", props.route.params)
  const [data, setData] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [filterChange, setFilterChange] = useState(false);
  const [selectedFromDate, setSelectedFromDate] = useState('');
  const [isFromDatePickerVisible, setFromDatePickerVisibility] =
    useState(false);
  const [selectedToDate, setSelectedToDate] = useState('');
  const [isToDatePickerVisible, setToDatePickerVisibility] = useState(false);
  const [workingDays, setWorkingDays] = useState();
  const [leaveDays, setLeaveDays] = useState();
  const [permissionDays, setPermissionDays] = useState();
  const [absentDays, setAbsentDays] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [filterData, setFilterData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedOverallFromDate, setSelectedOverallFromDate] = useState('');
  const [overallFromDatePicker, setOverallFromDatePicker] = useState(false);
  const [selectedOverallToDate, setSelectedOverallToDate] = useState('');
  const [overallToDatePicker, setOverallToDatePicker] = useState(false);
  const [userValueData, setUserValueData] = useState([]);
  const [showEmpModel, setShowEmpModel] = useState(false);
  const [employeeDetails, setEmployeeDetails] = useState([]);
  const [employeeId, setEmployeeId] = useState();

  const isFocused = useIsFocused();

  const header = ['Emp.ID', 'Name', 'Bonus', 'Bonus Hrs', 'Late', 'Late Hrs'];
  //overall From Date
  const showOverallFromDate = () => {
    setOverallFromDatePicker(true);
  };

  const hideOverallFromDate = () => {
    setOverallFromDatePicker(false);
  };

  const handleOverallFromDateConfirm = date => {
    setSelectedOverallFromDate(date);
    hideOverallFromDate();
  };

  //overall To Date
  const showOverallToDate = () => {
    setOverallToDatePicker(true);
  };

  const hideOverallToDate = () => {
    setOverallToDatePicker(false);
  };

  const handleOverallToDateConfirm = date => {
    setSelectedOverallToDate(date);
    hideOverallToDate();
  };

  //From Date
  const showFromDatePicker = () => {
    setFromDatePickerVisibility(true);
  };

  const hideFromDatePicker = () => {
    setFromDatePickerVisibility(false);
  };

  const handleFromDateConfirm = date => {
    setSelectedFromDate(date);
    hideFromDatePicker();
  };

  //To Date
  const showToDatePicker = () => {
    setToDatePickerVisibility(true);
  };

  const hideToDatePicker = () => {
    setToDatePickerVisibility(false);
  };

  const handleToDateConfirm = date => {
    setSelectedToDate(date);
    hideToDatePicker();
  };

  const getEmployeeData = values => {
    let date = new Date();

    Api.get(`api/v1/attendance/report/all/users`).then(res => {
      const data = res.data.attendanceReport;
      setData(data);
      setUserValueData(data);
      setFilterData(data);
      setOpenModal(false);
      setFilterChange(false);
      setSelectedFromDate('');
      setSelectedToDate('');
      setIsLoading(false);
      setRefreshing(false);
    });
  };
  const getEmployeeDataSearch = values => {
    const strtDate = moment(values.selectedFromDate)
      .tz('Asia/Kolkata')
      .format('ll');
    const endDate = moment(values.selectedToDate)
      .tz('Asia/Kolkata')
      .format('ll');
    Api.get(`api/v1/attendance/all`, {
      params: {
        startDate: strtDate,
        endDate: endDate,
        userId: values?.user,
      },
    }).then(res => {
      const data = res?.data?.data?.attendanceData;
      setOpenModal(false);
      setData(data);
      setFilterData(data);
      setWorkingDays(res?.data?.data?.noOfPresent);
      setLeaveDays(res?.data?.data?.noOfLeaves);
      setPermissionDays(res?.data?.data?.noOfPermission);
      setAbsentDays(res?.data?.data?.noOfAbsent);
      setSelectedToDate('');
      setSelectedFromDate('');
    });
  };

  const getOverallFilterdate = () => {
    const startDates = moment(selectedOverallFromDate)
      .tz('Asia/Kolkata')
      .format('ll');
    const endDates = moment(selectedOverallToDate)
      .tz('Asia/Kolkata')
      .format('ll');
    var startDate = new Date(startDates);
    var endDate = new Date(endDates);
    startDate.setDate(startDate.getDate() + 1);
    endDate.setDate(endDate.getDate() + 1);
    Api.get('api/v1/attendance/report/date/wise', {
      params: {
        startDate: startDate,
        endDate: endDate,
        userId: employeeId,
      },
    }).then(res => {
      const data = res.data.attendanceReport;

      setData(data);
      setFilterData(data);
      setFilterChange(false);
      setSelectedFromDate('');
      setSelectedToDate('');
      setIsLoading(false);
    });
  };
  const getEmployeeFilterData = () => {
    const startDates = moment(selectedOverallFromDate)
      .tz('Asia/Kolkata')
      .format('ll');
    const endDates = moment(selectedOverallToDate)
      .tz('Asia/Kolkata')
      .format('ll');
    var startDate = new Date(startDates);
    var endDate = new Date(endDates);
    startDate.setDate(startDate.getDate() + 1);
    endDate.setDate(endDate.getDate() + 1);
    Api.get('api/v1/attendance/employee/report/date/wise', {
      params: {
        startDate: startDate,
        endDate: endDate,
        userId: employeeId,
      },
    }).then(res => {
      const data = res.data.attendanceReport;

      setEmployeeDetails(data);
      setIsLoading(false);
    });
  };
  const getEmployeeDetails = values => {
    const uId = values.userId.userId;
    setEmployeeId(values.userId.userId);
    Api.get('/api/v1/attendance/employee/report/', {
      params: {
        userId: uId,
      },
    }).then(res => {
      const data = res.data.attendanceReport;
      setEmployeeDetails(data);
    });
  };

  let employeeSingleDetails = employeeDetails?.map(list => {
    return [
      list?.empId ? list?.empId : list?._id?.empId,
      <View style={{alignItems: 'center'}}>
        <Text
          style={{color: 'blue'}}
          onPress={() => {
            getEmployeeDetails(list);
            setShowEmpModel(true);
          }}>
          {list?.empName ? list?.empName : list?._id?.empName}
        </Text>
      </View>,
      workingDays
        ? workingDays
        : list.present
        ? list.present
        : list.permission
        ? list.permission
        : 0,
      leaveDays ? leaveDays : list.totalLeaveDays ? list.totalLeaveDays : 0,
      permissionDays
        ? permissionDays + ' hrs'
        : list?.permission
        ? `${list.permission} (${list.totalPermissionHours} hrs)`
        : 0,
      absentDays ? absentDays : list?.absent ? list?.absent : 0,
    ];
  });
  let employeeData = data?.map(list => {
    return [
      list?.empId ? list?.empId : list?._id?.empId,
      <View>
        <Text
          style={{color: 'blue'}}
          onPress={() => {
            getEmployeeDetails(list);
            setShowEmpModel(true);
          }}>
          {list?.empName ? list?.empName : list?._id?.empName}
        </Text>
      </View>,
      workingDays
        ? workingDays
        : list.present
        ? list.present
        : list.permission
        ? list.permission
        : 0,
      leaveDays ? leaveDays : list.totalLeaveDays ? list.totalLeaveDays : 0,
      permissionDays
        ? permissionDays + ' hrs'
        : list?.permission
        ? `${list.permission} (${list.totalPermissionHours} hrs)`
        : 0,
      absentDays ? absentDays : list?.absent ? list?.absent : 0,
    ];
  });

  const noReportContent = [['No Reports To Display...!']];

  const errorHandlingSchema = yup.object().shape({
    user: yup
      .string()
      .typeError('User is required')
      .required('User is required'),
    selectedFromDate: yup.string().required('From Date is required'),
    selectedToDate: yup.string().required('To Date is required'),
  });

  useEffect(() => {
    if (isFocused) {
      getEmployeeData();
      setSelectedOverallFromDate('');
      setSelectedOverallToDate('');
    }
  }, [isFocused]);

  const searchFilterFunction = text => {
    const newData = filterData.filter(item => {
      const itemData = `${item?._id?.empName.toUpperCase()} ${item?._id?.empId.toUpperCase()}`;
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  return (
    <View style={styles.contentMain}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View style={styles.employeeModelView}>
              <View style={styles.employeeModalView}>
                <View style={{height: '100%', width: '100%'}}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      width: '100%',
                      borderBottomColor: 'gray',
                      padding: 10,
                      paddingTop: 0,
                      height: '7%',
                    }}>
                  </View>
                  <View style={{height: '18%', width: '100%'}}>
                    <View
                      style={{
                        flexDirection: 'row',
                        width: '100%',
                        justifyContent: 'space-between',
                        paddingBottom: 10,
                      }}>
                      <View style={{width: '48%', paddingLeft: 20}}>
                        <TouchableOpacity
                          style={styles.overallInputStyle}
                          onPress={showOverallFromDate}>
                          <IconCalendar
                            name="calendar"
                            size={18}
                            color="#0D59A9"
                          />
                          <Text
                            style={
                              selectedOverallFromDate
                                ? {
                                    paddingLeft: 10,
                                    color: 'black',
                                    fontSize: 15,
                                  }
                                : {paddingLeft: 10, color: 'gray', fontSize: 13}
                            }>
                            {` ${
                              selectedOverallFromDate
                                ? moment(selectedOverallFromDate).format(
                                    'DD MMM YYYY',
                                  )
                                : 'Select From Date'
                            }`}
                          </Text>
                          <DateTimePickerModal
                            isVisible={overallFromDatePicker}
                            mode="date"
                            onConfirm={handleOverallFromDateConfirm}
                            onCancel={hideOverallFromDate}
                            value={selectedOverallFromDate}
                            maximumDate={new Date()}
                          />
                        </TouchableOpacity>
                      </View>
                      <View style={{width: '48%', paddingRight: 20}}>
                        <TouchableOpacity
                          style={styles.overallInputStyle}
                          onPress={showOverallToDate}>
                          <IconCalendar
                            name="calendar"
                            size={18}
                            color="#0D59A9"
                          />
                          <Text
                            style={
                              selectedOverallToDate
                                ? {
                                    paddingLeft: 10,
                                    color: 'black',
                                    fontSize: 15,
                                  }
                                : {paddingLeft: 10, color: 'gray', fontSize: 13}
                            }>
                            {` ${
                              selectedOverallToDate
                                ? moment(selectedOverallToDate).format(
                                    'DD MMM YYYY',
                                  )
                                : 'Select To Date'
                            }`}
                          </Text>
                          <DateTimePickerModal
                            isVisible={overallToDatePicker}
                            mode="date"
                            onConfirm={handleOverallToDateConfirm}
                            onCancel={hideOverallToDate}
                            value={selectedOverallToDate}
                            maximumDate={Date.now()}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        width: '100%',
                        justifyContent: 'flex-end',
                        padding: 10,
                      }}>
                      <TouchableOpacity
                        onPress={() => getEmployeeFilterData()}
                        style={{
                          height: 40,
                          width: 120,
                          backgroundColor:
                            selectedOverallFromDate && selectedOverallToDate
                              ? '#0D59A9'
                              : 'gray',
                          borderRadius: 5,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        disabled={
                          selectedOverallFromDate && selectedOverallToDate
                            ? false
                            : true
                        }>
                        <Text style={styles.applyText}>Search</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View
                    style={{
                      width: '100%',
                      padding: 3,
                      height: '65%',
                    }}>
                    <ScrollView
                      keyboardShouldPersistTaps="handled"
                      showsVerticalScrollIndicator={false}
                      refreshControl={
                        <RefreshControl
                          refreshing={refreshing}
                          onRefresh={() => {
                            setRefreshing(true);
                            setWorkingDays();
                            setLeaveDays();
                            setPermissionDays();
                            setAbsentDays();
                            getEmployeeData();
                            setSelectedOverallFromDate('');
                            setSelectedOverallToDate('');
                          }}
                          colors={['#0D59A9']}
                          progressBackgroundColor="#fff"
                        />
                      }>
                      <Table
                        borderStyle={{borderWidth: 1, borderColor: 'black'}}>
                        <Row
                          data={header}
                          style={{backgroundColor: '#0D59A9'}}
                          height={40}
                          flexArr={[0.8, 1.5, 0.5, 0.8, 0.5, 0.8]}
                          textStyle={{
                            textAlign: 'center',
                            fontSize: 11,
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
                              employeeSingleDetails?.length > 0
                                ? employeeSingleDetails
                                : noReportContent
                            }
                            flexArr={[1, 2, 0.5, 0.5, 0.8, 0.5]}
                            textStyle={{
                              textAlign: 'center',
                              fontSize: 11,
                              height: 40,
                              textAlignVertical: 'center',
                            }}
                            style={{height: 30}}
                          />
                        </TableWrapper>
                      </Table>
                    </ScrollView>
                  </View>
                  <View style={styles.closeSectionStyle}>
                    <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() => {
                        setShowEmpModel(false);
                        setFilterChange(false);
                      }}>
                      <Text style={styles.closeButtonText}>Close</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contentMain: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  modalContent: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 20,
    paddingTop: 10,
  },
  cancelText: {color: 'black', fontSize: 15, fontWeight: 'bold'},
  applyText: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
    alignItems: 'center',
  },
  cancelBtn: {
    width: 80,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginRight: 10,
    borderWidth: 1,
  },
  closeSectionStyle: {
    width: '100%',
    borderRadius: 15,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  closeButton: {
    backgroundColor: '#0D59A9',
    width: '90%',
    height: 45,
    borderRadius: 8,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  applyBtn: {
    backgroundColor: '#0D59A9',
    width: 80,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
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
  filterMain: {
    padding: 20,
    paddingTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingBottom: 0,
    paddingTop: 3,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  overallInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 40,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterBtn: {
    backgroundColor: 'white',
    width: 50,
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    paddingBottom: 3,
    paddingTop: 0,
  },
  wrapper: {
    flexDirection: 1,
  },
  employeeModelView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  modalView: {
    width: 360,
    height: 410,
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
  employeeModalView: {
    width: '100%',
    height: '100%',
    backgroundColor: '#fff',
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 4,
    elevation: 5,
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
});
