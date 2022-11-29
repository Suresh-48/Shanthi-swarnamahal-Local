import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
} from 'react-native';
import Box from 'react-native-vector-icons/FontAwesome5';
import Document from 'react-native-vector-icons/FontAwesome';
import Api from '../../Api';

export default function HomeScreen({navigation}) {
  const [userRole, setUserRole] = useState('');
  const [employeeData, setEmployeeData] = useState([]);

  const getUserData = async () => {
    const userId = await AsyncStorage.getItem('userId');
    Api.get(`api/v1/user/employee/${userId}`).then(res => {
      const employeeData = res?.data?.userData[0]?.permissionModules[0];
      setEmployeeData(employeeData);
    });
  };

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setUserRole(userRole);
  };
  useEffect(() => {
    getUserData();
    getUserRole();
  }, []);

  return (
    <View style={styles.mainView}>
      {userRole === 'employee' ||
      userRole === 'admin' ||
      userRole === 'super_admin' ? (
        <View style={{flex: 1, paddingTop: 20}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-evenly',
              marginBottom: 20,
            }}>
            {(userRole === 'employee' && employeeData?.employees === 'open') ||
            (userRole === 'admin' && employeeData?.employees === 'open') ||
            userRole === 'super_admin' ? (
              <TouchableOpacity
                onPress={() => navigation.navigate('employee_list')}
                style={{
                  width: 150,
                  backgroundColor: '#d7edf9',
                  height: 150,
                  elevation: 7,
                  borderRadius: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Image
                  style={styles.imageStyleOne}
                  source={require('../../Images/EmployeesImg.png')}
                />
                <Text
                  style={{
                    padding: 10,
                    paddingRight: 0,
                    paddingLeft: 0,
                    fontSize: 20,
                    fontWeight: 'bold',
                  }}>
                  Employees
                </Text>
              </TouchableOpacity>
            ) : null}

            {(userRole === 'employee' && employeeData?.technician === 'open') ||
            (userRole === 'admin' && employeeData?.technician === 'open') ||
            userRole === 'super_admin' ? (
              <TouchableOpacity
                onPress={() => navigation.navigate('technician_list')}
                style={{
                  width: 150,
                  backgroundColor: '#d7edf9',
                  height: 150,
                  elevation: 7,
                  borderRadius: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Image
                  style={styles.imageStyleTwo}
                  source={require('../../Images/TechnicianImg.png')}
                />
                <Text
                  style={{
                    padding: 10,
                    paddingRight: 0,
                    paddingLeft: 0,
                    fontSize: 20,
                    fontWeight: 'bold',
                  }}>
                  Technician
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-evenly',
              marginBottom: 20,
            }}>
            {(userRole === 'employee' && employeeData?.aachari === 'open') ||
            (userRole === 'admin' && employeeData?.aachari === 'open') ||
            userRole === 'super_admin' ? (
              <TouchableOpacity
                onPress={() => navigation.navigate('aachari_list')}
                style={{
                  width: 150,
                  backgroundColor: '#d7edf9',
                  height: 150,
                  elevation: 7,
                  borderRadius: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Image
                  style={styles.imageStyleThree}
                  source={require('../../Images/Aachari.png')}
                />
                <Text
                  style={{
                    padding: 10,
                    paddingRight: 0,
                    paddingLeft: 0,
                    fontSize: 20,
                    fontWeight: 'bold',
                  }}>
                  Aachari
                </Text>
              </TouchableOpacity>
            ) : null}
            {(userRole === 'employee' && employeeData?.inward === 'open') ||
            (userRole === 'admin' && employeeData?.inward === 'open') ||
            userRole === 'super_admin' ? (
              <TouchableOpacity
                onPress={() => navigation.navigate('product_inward_list')}
                style={{
                  width: 150,
                  backgroundColor: '#d7edf9',
                  height: 150,
                  elevation: 7,
                  borderRadius: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Box name="box" size={45} />
                <Text
                  style={{
                    padding: 10,
                    paddingRight: 0,
                    paddingLeft: 0,
                    fontSize: 20,
                    fontWeight: 'bold',
                  }}>
                  Inward
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
          <View
            style={{
              flexDirection: 'row',
              paddingLeft:35,
            }}>
            {(userRole === 'employee' && employeeData?.outward === 'open') ||
            (userRole === 'admin' && employeeData?.outward === 'open') ||
            userRole === 'super_admin' ? (
              <TouchableOpacity
                onPress={() => navigation.navigate('product_outward_list')}
                style={{
                  width: 150,
                  backgroundColor: '#d7edf9',
                  height: 150,
                  elevation: 7,
                  borderRadius: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Box name="box-open" size={40} />
                <Text
                  style={{
                    padding: 10,
                    paddingRight: 0,
                    paddingLeft: 0,
                    fontSize: 20,
                    fontWeight: 'bold',
                  }}>
                  Outward
                </Text>
              </TouchableOpacity>
            ) : null}
            <View></View>
          </View>
        </View>
      ) : userRole === 'aachari' ? (
        <View style={{flex: 1, padding: 20}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <TouchableOpacity
              onPress={() => navigation.navigate('jewel_makings_list')}
              style={{
                width: '100%',
                backgroundColor: '#d7edf9',
                height: 150,
                elevation: 7,
                borderRadius: 10,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Document name="diamond" size={40} />
              <Text
                style={{
                  padding: 10,
                  paddingRight: 0,
                  paddingLeft: 0,
                  fontSize: 20,
                  fontWeight: 'bold',
                }}>
                Jewel Making
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageStyleOne: {
    width: 125,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  imageStyleTwo: {
    width: 50,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  imageStyleThree: {
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  renderCard: {
    flex: 1,
    margin: 15,
    height: 150,
    elevation: 7,
    borderRadius: 10,
    backgroundColor: '#d7edf9',
  },
  invisibleCard: {
    flex: 1,
    margin: 15,
    height: 150,
    backgroundColor: 'transparent',
  },
  renderCardBtn: {
    flex: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  renderCardBtnInvisible: {
    flex: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  renderCardOne: {
    height: 150,
    width: '50%',
    elevation: 7,
    borderRadius: 10,
    backgroundColor: '#d7edf9',
    margin: 10,
  },
});
