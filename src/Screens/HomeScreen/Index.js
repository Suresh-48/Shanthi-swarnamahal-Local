import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  BackHandler,
  Alert,
  Platform,
  Modal,
} from 'react-native';
import Box from 'react-native-vector-icons/FontAwesome5';
import Document from 'react-native-vector-icons/FontAwesome';
import Api from '../../Api';
import {useNavigationState} from '@react-navigation/native';

export default function HomeScreen({navigation}) {
  const [userRole, setUserRole] = useState('');
  const [employeeData, setEmployeeData] = useState([]);
  const [openLogoutModal, setOpenLogoutModal] = useState(false);

  const dataList =
    userRole === 'employee' ||
    userRole === 'admin' ||
    userRole === 'super_admin'
      ? [
          (userRole === 'employee' && employeeData?.employees === 'open') ||
          (userRole === 'admin' && employeeData?.employees === 'open') ||
          userRole === 'super_admin'
            ? {
                key: '1',
                src: require('../../Images/EmployeesImg.png'),
                name: 'Employees',
              }
            : null,
          (userRole === 'employee' && employeeData?.technician === 'open') ||
          (userRole === 'admin' && employeeData?.technician === 'open') ||
          userRole === 'super_admin'
            ? {
                key: '2',
                src: require('../../Images/TechnicianImg.png'),
                name: 'Technicians',
              }
            : null,
          (userRole === 'employee' && employeeData?.aachari === 'open') ||
          (userRole === 'admin' && employeeData?.aachari === 'open') ||
          userRole === 'super_admin'
            ? {
                key: '3',
                src: require('../../Images/Aachari.png'),
                name: 'Aachari',
              }
            : null,
          (userRole === 'employee' && employeeData?.inward === 'open') ||
          (userRole === 'admin' && employeeData?.inward === 'open') ||
          userRole === 'super_admin'
            ? {
                key: '4',
                src: '',
                name: 'Inward',
              }
            : null,
          (userRole === 'employee' && employeeData?.outward === 'open') ||
          (userRole === 'admin' && employeeData?.outward === 'open') ||
          userRole === 'super_admin'
            ? {
                key: '5',
                src: '',
                name: 'Outward',
              }
            : null,
          (userRole === 'employee' && employeeData?.inwardCreate === 'open') ||
          (userRole === 'admin' && employeeData?.inwardCreate === 'open') ||
          userRole === 'super_admin'
            ? {
                key: '6',
                src: '',
                name: 'Create Inward',
              }
            : null,
        ]
      : userRole === 'aachari'
      ? [
          {
            name: 'Jewel Makings',
            role: 'aachari',
          },
        ]
      : userRole === 'employee'
      ? [
          {
            src: require('../../Images/EmployeesImg.png'),
            name: 'Employee',
            role: 'employee',
          },
        ]
      : [
          {
            key: '2',
            src: require('../../Images/TechnicianImg.png'),
            name: 'Technicians',
          },
        ];

  const renderItem = ({item, index}) => {
    return (
      <View style={item.empty ? styles.invisibleCard : styles.renderCard}>
        <TouchableOpacity
          onPress={() =>
            item.key === '1'
              ? navigation.navigate('employee_list')
              : item.key === '2'
              ? navigation.navigate('technician_list')
              : item.key === '3'
              ? navigation.navigate('aachari_list')
              : item.key === '4'
              ? navigation.navigate('product_inward_list')
              : item.key === '5'
              ? navigation.navigate('product_outward_list')
              : item.role === 'aachari'
              ? navigation.navigate('jewel_makings_list')
              : item.role === 'employee'
              ? navigation.navigate('employee_list')
              : item.key === '6'
              ? navigation.navigate('create_product_inward')
              : null
          }
          style={
            item.empty ? styles.renderCardBtnInvisible : styles.renderCardBtn
          }>
          {item.key === '4' ? (
            <Box name="box" size={45} />
          ) : item.key === '5' ? (
            <Box name="box-open" size={40} />
          ) : item.role === 'aachari' ? (
            <Document name="diamond" size={40} />
          ) : item.role === 'employee' ? (
            <Box name="user-tie" size={40} />
          ) : item.key === '6' ? (
            <Box name="file-invoice" size={40} />
          ) : (
            <Image
              style={
                item.key === '1'
                  ? styles.imageStyleOne
                  : item.key === '2'
                  ? styles.imageStyleTwo
                  : item.key === '3'
                  ? styles.imageStyleThree
                  : styles.imageStyleTwo
              }
              source={item.src}
            />
          )}
          <Text
            style={{
              padding: 10,
              paddingRight: 0,
              paddingLeft: 0,
              fontSize: 20,
              fontWeight: 'bold',
            }}>
            {item.name}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
  const numColumns = 2;

  const formData = (dataList, numColumns) => {
    const totalRows = Math.floor(dataList.length / numColumns);
    let totalLastRows = dataList.length - totalRows * numColumns;

    while (totalLastRows !== 0 && totalLastRows !== numColumns) {
      dataList.push({key: 'blank', empty: true});
      totalLastRows++;
    }
    return dataList;
  };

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

  //index to get index of home screen when index == 0 in navigation stack
  const index = useNavigationState(state => state.index);

  const backAction = () => {
    setOpenLogoutModal(true);
    return true;
  };

  useEffect(() => {
    getUserData();
    getUserRole();
    // if index==0 this is initial screen 'Home Screen'
    if (index == 0) {
      BackHandler.addEventListener('hardwareBackPress', backAction);
      return () =>
        BackHandler.removeEventListener('hardwareBackPress', backAction);
    }
  }, [index]);

  return (
    <View style={styles.mainView}>
      <View style={{marginTop: 30, padding: 10, paddingTop: 0}}>
        <FlatList
          data={
            userRole === 'aachari' || userRole === 'employee'
              ? dataList
              : formData(dataList, numColumns)
          }
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          numColumns={numColumns}
        />
      </View>
      <Modal animationType="fade" transparent={true} visible={openLogoutModal}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to "Exit" ?
            </Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'gray',
                  borderRadius: 10,
                  margin: 30,
                  marginRight: 10,
                  marginBottom: 0,
                }}
                onPress={() => {
                  setOpenLogoutModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#D22B2B',
                  borderRadius: 10,
                  margin: 30,
                  marginLeft: 10,
                  marginBottom: 0,
                }}
                onPress={() => {
                  BackHandler.exitApp();
                  setOpenLogoutModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>ok</Text>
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
    marginTop: 0,
    height: 150,
    elevation: 7,
    borderRadius: 10,
    backgroundColor: '#d7edf9',
  },
  invisibleCard: {
    flex: 1,
    margin: 15,
    marginTop: 0,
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
});
