import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Checkbox} from 'react-native-paper';
import Api from '../../../Api';

function UserPermission(props) {
  const [employees, setEmployees] = useState(false);
  const [employeesReport, setEmployeesReport] = useState(false);
  const [aachari, setAachari] = useState(false);
  const [technician, setTechnician] = useState(false);
  const [jewelMaking, setJewelMaking] = useState(false);
  const [attendance, setAttendance] = useState(false);
  const [attendanceReport, setAttendanceReport] = useState(false);
  const [inward, setInward] = useState(false);
  const [outward, setOutward] = useState(false);
  const [inwardCreate, setInwardCreate] = useState(false);
  const [employeeDetails, setEmployeeDetails] = useState(
    props?.route?.params?.employeeDetails,
  );

  const updateUserPermission = () => {
    const userId = employeeDetails.id;
    Api.put(`api/v1/user/permission/access/${userId}`, {
      employees: employees === true ? 'open' : 'close',
      employeesReport: employeesReport === true ? 'open' : 'close',
      aachari: aachari === true ? 'open' : 'close',
      technician: technician === true ? 'open' : 'close',
      jewelMaking: jewelMaking === true ? 'open' : 'close',
      attendance: attendance === true ? 'open' : 'close',
      attendanceReport: attendanceReport === true ? 'open' : 'close',
      inward: inward === true ? 'open' : 'close',
      outward: outward === true ? 'open' : 'close',
      inwardCreate: inwardCreate === true ? 'open' : 'close',
    }).then(res => {
      if (res.data.status === 'Success') {
        alert('User Permissions Updated...!!!');
      }
    });
  };

  const getUserData = async () => {
    const userId = employeeDetails.id;
    Api.get(`api/v1/user/employee/${userId}`).then(res => {
      const employeeData = res?.data?.userData[0]?.permissionModules[0];
      setEmployees(employeeData.employees === 'open' ? true : false);
      setEmployeesReport(
        employeeData.employeesReport === 'open' ? true : false,
      );
      setAachari(employeeData.aachari === 'open' ? true : false);
      setTechnician(employeeData.technician === 'open' ? true : false);
      setJewelMaking(employeeData.jewelMaking === 'open' ? true : false);
      setAttendance(employeeData.attendance === 'open' ? true : false);
      setAttendanceReport(
        employeeData.attendanceReport === 'open' ? true : false,
      );
      setInward(employeeData.inward === 'open' ? true : false);
      setOutward(employeeData.outward === 'open' ? true : false);
      setInwardCreate(employeeData.inwardCreate === 'open' ? true : false);
    });
  };

  useEffect(() => {
    getUserData();
  }, []);

  return (
    <View style={styles.mainView}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.mainViewSec}>
          <View style={styles.selectView}>
            <TouchableOpacity
              style={styles.selectBtn}
              onPress={() => {
                setEmployees(true);
                setEmployeesReport(true);
                setAachari(true);
                setTechnician(true);
                setJewelMaking(true);
                setAttendance(true);
                setAttendanceReport(true);
                setInward(true);
                setOutward(true);
                setInwardCreate(true);
              }}>
              <Text style={styles.createButtonText}>Select All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Employees</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={employees ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setEmployees(!employees);
                }}
              />
            </View>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Employees Report</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={employeesReport ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setEmployeesReport(!employeesReport);
                }}
              />
            </View>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Aachari</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={aachari ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setAachari(!aachari);
                }}
              />
            </View>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Technicians</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={technician ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setTechnician(!technician);
                }}
              />
            </View>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Jewel Making</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={jewelMaking ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setJewelMaking(!jewelMaking);
                }}
              />
            </View>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Attendance</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={attendance ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setAttendance(!attendance);
                }}
              />
            </View>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Attendance Report</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={attendanceReport ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setAttendanceReport(!attendanceReport);
                }}
              />
            </View>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Inward</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={inward ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setInward(!inward);
                }}
              />
            </View>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Outward</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={outward ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setOutward(!outward);
                }}
              />
            </View>
          </View>
          <View style={styles.checkBoxAlign}>
            <View style={{flex: 1}}>
              <Text>Inward Create</Text>
            </View>
            <View style={styles.boxStyle}>
              <Checkbox
                status={inwardCreate ? 'checked' : 'unchecked'}
                color={'#0D59A9'}
                onPress={() => {
                  setInwardCreate(!inwardCreate);
                }}
              />
            </View>
          </View>
          <View style={styles.btnView}>
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={() => updateUserPermission()}>
              <Text style={styles.createButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export default UserPermission;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mainViewSec: {
    padding: 20,
    paddingTop:10
  },
  checkBoxAlign: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 10,
  },
  boxStyle: {
    flexDirection: 'row',
  },
  submitBtn: {
    backgroundColor: '#0D59A9',
    width: '80%',
    height: 45,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectBtn: {
    backgroundColor: '#0D59A9',
    width: '40%',
    height: 45,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnView: {
    alignItems: 'center',
    padding: 20,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  selectView: {
    alignItems: 'flex-end',
    padding: 10,
    paddingTop: 0,
  },
});
